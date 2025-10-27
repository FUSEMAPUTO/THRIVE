import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2";
import * as kv from "./kv_store.tsx";

const app = new Hono();

app.use("*", cors());
app.use("*", logger(console.log));

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

// Helper function to generate unique IDs
function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Helper to log activity
async function logActivity(
  userId: string,
  action: string,
  details: any,
) {
  const logId = generateId();
  await kv.set(`activitylog:${logId}`, {
    id: logId,
    userId,
    action,
    details,
    timestamp: new Date().toISOString(),
  });
}

// Enhanced lead scoring with more factors
function calculateLeadScore(supporter: any) {
  let score = 0;

  // Engagement stage scoring (0-40 points)
  const stageScores: Record<string, number> = {
    unaware: 0,
    awareness: 10,
    interest: 20,
    engaged: 30,
    support: 35,
    committed: 40,
  };
  score += stageScores[supporter.engagementStage] || 0;

  // Demographics (0-15 points)
  if (supporter.age >= 18 && supporter.age <= 60) score += 5; // Voting age
  if (
    supporter.education &&
    ["tertiary", "secondary"].includes(supporter.education)
  )
    score += 5;
  if (supporter.householdSize >= 3) score += 5; // Influence on household

  // Civic engagement (0-20 points)
  if (supporter.votingInterest === "very_interested")
    score += 10;
  else if (supporter.votingInterest === "interested")
    score += 5;
  if (supporter.communityInvolvement === "high") score += 10;
  else if (supporter.communityInvolvement === "medium")
    score += 5;

  // Activity and contact (0-15 points)
  if (supporter.lastContactDate) {
    const daysSinceContact = Math.floor(
      (Date.now() -
        new Date(supporter.lastContactDate).getTime()) /
        (1000 * 60 * 60 * 24),
    );
    if (daysSinceContact < 7) score += 15;
    else if (daysSinceContact < 30) score += 10;
    else if (daysSinceContact < 90) score += 5;
  }

  // Volunteer and peer influence (0-10 points)
  if (supporter.isVolunteer) score += 10;

  return Math.min(score, 100);
}

// ============= AUTH & USER MANAGEMENT ROUTES =============

app.post("/make-server-55f7612f/signup", async (c) => {
  try {
    const {
      email,
      password,
      name,
      role = "viewer",
    } = await c.req.json();

    if (!email || !password || !name) {
      return c.json(
        { error: "Email, password, and name are required" },
        400,
      );
    }

    const { data, error } =
      await supabase.auth.admin.createUser({
        email,
        password,
        user_metadata: { name, role },
        email_confirm: true,
      });

    if (error) {
      console.log(
        `Error creating user during signup: ${error.message}`,
      );
      return c.json({ error: error.message }, 400);
    }

    await kv.set(`user:${data.user.id}`, {
      id: data.user.id,
      email,
      name,
      role,
      createdAt: new Date().toISOString(),
      active: true,
    });

    return c.json({ success: true, user: data.user });
  } catch (error) {
    console.log(`Server error during signup: ${error}`);
    return c.json({ error: "Signup failed" }, 500);
  }
});

app.get("/make-server-55f7612f/users", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const currentUser = await kv.get(`user:${user.id}`);
    if (currentUser?.role !== "admin") {
      return c.json({ error: "Admin access required" }, 403);
    }

    const users = await kv.getByPrefix("user:");
    return c.json({ users });
  } catch (error) {
    console.log(`Error fetching users: ${error}`);
    return c.json({ error: "Failed to fetch users" }, 500);
  }
});

app.put("/make-server-55f7612f/users/:id", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const currentUser = await kv.get(`user:${user.id}`);
    if (currentUser?.role !== "admin") {
      return c.json({ error: "Admin access required" }, 403);
    }

    const userId = c.req.param("id");
    const updates = await c.req.json();

    const existingUser = await kv.get(`user:${userId}`);
    if (!existingUser) {
      return c.json({ error: "User not found" }, 404);
    }

    const updatedUser = {
      ...existingUser,
      ...updates,
      id: userId,
    };
    await kv.set(`user:${userId}`, updatedUser);

    await logActivity(user.id, "user_updated", {
      targetUserId: userId,
      updates,
    });

    return c.json({ success: true, user: updatedUser });
  } catch (error) {
    console.log(`Error updating user: ${error}`);
    return c.json({ error: "Failed to update user" }, 500);
  }
});

// ============= SUPPORTER ROUTES (ENHANCED) =============

app.post("/make-server-55f7612f/supporters", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];

    let userId = null;
    if (
      accessToken &&
      accessToken !== Deno.env.get("SUPABASE_ANON_KEY")
    ) {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser(accessToken);
      if (!error && user?.id) {
        userId = user.id;
      }
    }

    const supporterData = await c.req.json();
    const supporterId = generateId();

    const supporter = {
      ...supporterData,
      id: supporterId,
      leadScore: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: userId,
      lastContactDate: new Date().toISOString(),
    };

    supporter.leadScore = calculateLeadScore(supporter);

    await kv.set(`supporter:${supporterId}`, supporter);

    if (userId) {
      await logActivity(userId, "supporter_created", {
        supporterId,
      });
    }

    console.log(
      `Created new supporter: ${supporterId} with score ${supporter.leadScore}`,
    );
    return c.json({ success: true, supporter });
  } catch (error) {
    console.log(`Error creating supporter: ${error}`);
    return c.json({ error: "Failed to create supporter" }, 500);
  }
});

app.get("/make-server-55f7612f/supporters", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const supporters = await kv.getByPrefix("supporter:");
    supporters.sort(
      (a: any, b: any) => b.leadScore - a.leadScore,
    );

    return c.json({ supporters });
  } catch (error) {
    console.log(`Error fetching supporters: ${error}`);
    return c.json({ error: "Failed to fetch supporters" }, 500);
  }
});

app.get("/make-server-55f7612f/supporters/:id", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const supporterId = c.req.param("id");
    const supporter = await kv.get(`supporter:${supporterId}`);

    if (!supporter) {
      return c.json({ error: "Supporter not found" }, 404);
    }

    return c.json({ supporter });
  } catch (error) {
    console.log(`Error fetching supporter: ${error}`);
    return c.json({ error: "Failed to fetch supporter" }, 500);
  }
});

app.put("/make-server-55f7612f/supporters/:id", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const supporterId = c.req.param("id");
    const updates = await c.req.json();

    const existing = await kv.get(`supporter:${supporterId}`);
    if (!existing) {
      return c.json({ error: "Supporter not found" }, 404);
    }

    const supporter = {
      ...existing,
      ...updates,
      id: supporterId,
      updatedAt: new Date().toISOString(),
    };

    supporter.leadScore = calculateLeadScore(supporter);
    await kv.set(`supporter:${supporterId}`, supporter);

    await logActivity(user.id, "supporter_updated", {
      supporterId,
      updates,
    });

    return c.json({ success: true, supporter });
  } catch (error) {
    console.log(`Error updating supporter: ${error}`);
    return c.json({ error: "Failed to update supporter" }, 500);
  }
});

app.delete(
  "/make-server-55f7612f/supporters/:id",
  async (c) => {
    try {
      const accessToken = c.req
        .header("Authorization")
        ?.split(" ")[1];
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser(accessToken);

      if (error || !user?.id) {
        return c.json({ error: "Unauthorized" }, 401);
      }

      const supporterId = c.req.param("id");
      await kv.del(`supporter:${supporterId}`);

      await logActivity(user.id, "supporter_deleted", {
        supporterId,
      });

      return c.json({ success: true });
    } catch (error) {
      console.log(`Error deleting supporter: ${error}`);
      return c.json(
        { error: "Failed to delete supporter" },
        500,
      );
    }
  },
);

// ============= CONTENT MANAGEMENT =============

app.post("/make-server-55f7612f/content", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const contentData = await c.req.json();
    const contentId = generateId();

    const content = {
      ...contentData,
      id: contentId,
      uploadedBy: user.id,
      createdAt: new Date().toISOString(),
    };

    await kv.set(`content:${contentId}`, content);
    await logActivity(user.id, "content_uploaded", {
      contentId,
      type: contentData.type,
    });

    return c.json({ success: true, content });
  } catch (error) {
    console.log(`Error creating content: ${error}`);
    return c.json({ error: "Failed to create content" }, 500);
  }
});

app.get("/make-server-55f7612f/content", async (c) => {
  try {
    const content = await kv.getByPrefix("content:");
    content.sort(
      (a: any, b: any) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime(),
    );

    return c.json({ content });
  } catch (error) {
    console.log(`Error fetching content: ${error}`);
    return c.json({ error: "Failed to fetch content" }, 500);
  }
});

app.delete("/make-server-55f7612f/content/:id", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const contentId = c.req.param("id");
    await kv.del(`content:${contentId}`);

    await logActivity(user.id, "content_deleted", {
      contentId,
    });

    return c.json({ success: true });
  } catch (error) {
    console.log(`Error deleting content: ${error}`);
    return c.json({ error: "Failed to delete content" }, 500);
  }
});

// ============= EVENT MANAGEMENT =============

app.post("/make-server-55f7612f/events", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const eventData = await c.req.json();
    const eventId = generateId();

    const event = {
      ...eventData,
      id: eventId,
      createdBy: user.id,
      createdAt: new Date().toISOString(),
      rsvps: [],
    };

    await kv.set(`event:${eventId}`, event);
    await logActivity(user.id, "event_created", {
      eventId,
      title: eventData.title,
    });

    return c.json({ success: true, event });
  } catch (error) {
    console.log(`Error creating event: ${error}`);
    return c.json({ error: "Failed to create event" }, 500);
  }
});

app.get("/make-server-55f7612f/events", async (c) => {
  try {
    const events = await kv.getByPrefix("event:");
    events.sort(
      (a: any, b: any) =>
        new Date(a.eventDate).getTime() -
        new Date(b.eventDate).getTime(),
    );

    return c.json({ events });
  } catch (error) {
    console.log(`Error fetching events: ${error}`);
    return c.json({ error: "Failed to fetch events" }, 500);
  }
});

app.post("/make-server-55f7612f/events/:id/rsvp", async (c) => {
  try {
    const eventId = c.req.param("id");
    const { supporterId, status } = await c.req.json();

    const event = await kv.get(`event:${eventId}`);
    if (!event) {
      return c.json({ error: "Event not found" }, 404);
    }

    const rsvps = event.rsvps || [];
    const existingIndex = rsvps.findIndex(
      (r: any) => r.supporterId === supporterId,
    );

    if (existingIndex >= 0) {
      rsvps[existingIndex] = {
        supporterId,
        status,
        timestamp: new Date().toISOString(),
      };
    } else {
      rsvps.push({
        supporterId,
        status,
        timestamp: new Date().toISOString(),
      });
    }

    event.rsvps = rsvps;
    await kv.set(`event:${eventId}`, event);

    return c.json({ success: true, event });
  } catch (error) {
    console.log(`Error updating RSVP: ${error}`);
    return c.json({ error: "Failed to update RSVP" }, 500);
  }
});

// ============= VOLUNTEER MANAGEMENT =============

app.post("/make-server-55f7612f/volunteers", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const volunteerData = await c.req.json();
    const volunteerId = generateId();

    const volunteer = {
      ...volunteerData,
      id: volunteerId,
      registeredBy: user.id,
      createdAt: new Date().toISOString(),
      tasks: [],
      hoursLogged: 0,
    };

    await kv.set(`volunteer:${volunteerId}`, volunteer);
    await logActivity(user.id, "volunteer_registered", {
      volunteerId,
    });

    return c.json({ success: true, volunteer });
  } catch (error) {
    console.log(`Error creating volunteer: ${error}`);
    return c.json({ error: "Failed to create volunteer" }, 500);
  }
});

app.get("/make-server-55f7612f/volunteers", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const volunteers = await kv.getByPrefix("volunteer:");
    return c.json({ volunteers });
  } catch (error) {
    console.log(`Error fetching volunteers: ${error}`);
    return c.json({ error: "Failed to fetch volunteers" }, 500);
  }
});

app.post(
  "/make-server-55f7612f/volunteers/:id/tasks",
  async (c) => {
    try {
      const accessToken = c.req
        .header("Authorization")
        ?.split(" ")[1];
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser(accessToken);

      if (error || !user?.id) {
        return c.json({ error: "Unauthorized" }, 401);
      }

      const volunteerId = c.req.param("id");
      const taskData = await c.req.json();

      const volunteer = await kv.get(
        `volunteer:${volunteerId}`,
      );
      if (!volunteer) {
        return c.json({ error: "Volunteer not found" }, 404);
      }

      const task = {
        ...taskData,
        id: generateId(),
        assignedAt: new Date().toISOString(),
        status: "pending",
      };

      volunteer.tasks = [...(volunteer.tasks || []), task];
      await kv.set(`volunteer:${volunteerId}`, volunteer);

      await logActivity(user.id, "task_assigned", {
        volunteerId,
        taskId: task.id,
      });

      return c.json({ success: true, volunteer });
    } catch (error) {
      console.log(`Error assigning task: ${error}`);
      return c.json({ error: "Failed to assign task" }, 500);
    }
  },
);

// ============= ANALYTICS ROUTES (ENHANCED) =============

app.get("/make-server-55f7612f/analytics", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const supporters = await kv.getByPrefix("supporter:");

    const totalSupporters = supporters.length;

    const engagementStages = supporters.reduce(
      (acc: any, s: any) => {
        acc[s.engagementStage] =
          (acc[s.engagementStage] || 0) + 1;
        return acc;
      },
      {},
    );

    const regionBreakdown = supporters.reduce(
      (acc: any, s: any) => {
        const region = s.region || "Unknown";
        acc[region] = (acc[region] || 0) + 1;
        return acc;
      },
      {},
    );

    const averageLeadScore =
      supporters.length > 0
        ? supporters.reduce(
            (sum: number, s: any) => sum + (s.leadScore || 0),
            0,
          ) / supporters.length
        : 0;

    const volunteerCount = supporters.filter(
      (s: any) => s.isVolunteer,
    ).length;

    const now = Date.now();
    const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;
    const fourteenDaysAgo = now - 14 * 24 * 60 * 60 * 1000;

    const last7Days = supporters.filter(
      (s: any) =>
        new Date(s.createdAt).getTime() > sevenDaysAgo,
    ).length;

    const previous7Days = supporters.filter((s: any) => {
      const createdTime = new Date(s.createdAt).getTime();
      return (
        createdTime > fourteenDaysAgo &&
        createdTime <= sevenDaysAgo
      );
    }).length;

    const growthRate =
      previous7Days > 0
        ? ((last7Days - previous7Days) / previous7Days) * 100
        : 100;

    // Demographics breakdown
    const ageGroups = supporters.reduce((acc: any, s: any) => {
      if (!s.age) return acc;
      const group =
        s.age < 25
          ? "18-24"
          : s.age < 35
            ? "25-34"
            : s.age < 50
              ? "35-49"
              : "50+";
      acc[group] = (acc[group] || 0) + 1;
      return acc;
    }, {});

    const genderBreakdown = supporters.reduce(
      (acc: any, s: any) => {
        const gender = s.gender || "Unknown";
        acc[gender] = (acc[gender] || 0) + 1;
        return acc;
      },
      {},
    );

    // Engagement over time (last 30 days)
    const engagementTimeline = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date(
        Date.now() - i * 24 * 60 * 60 * 1000,
      );
      date.setHours(0, 0, 0, 0);
      const nextDate = new Date(
        date.getTime() + 24 * 60 * 60 * 1000,
      );

      const count = supporters.filter((s: any) => {
        const created = new Date(s.createdAt);
        return created >= date && created < nextDate;
      }).length;

      engagementTimeline.push({
        date: date.toISOString().split("T")[0],
        count,
      });
    }

    return c.json({
      totalSupporters,
      engagementStages,
      regionBreakdown,
      averageLeadScore: Math.round(averageLeadScore),
      volunteerCount,
      growthRate: Math.round(growthRate * 10) / 10,
      last7DaysCount: last7Days,
      ageGroups,
      genderBreakdown,
      engagementTimeline,
    });
  } catch (error) {
    console.log(`Error fetching analytics: ${error}`);
    return c.json({ error: "Failed to fetch analytics" }, 500);
  }
});

app.get(
  "/make-server-55f7612f/analytics/heatmap",
  async (c) => {
    try {
      const accessToken = c.req
        .header("Authorization")
        ?.split(" ")[1];
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser(accessToken);

      if (error || !user?.id) {
        return c.json({ error: "Unauthorized" }, 401);
      }

      const supporters = await kv.getByPrefix("supporter:");

      const heatmapData = supporters
        .map((s: any) => ({
          region: s.region,
          district: s.district,
          constituency: s.constituency,
          lat: s.latitude || null,
          lng: s.longitude || null,
          leadScore: s.leadScore,
          engagementStage: s.engagementStage,
        }))
        .filter((d) => d.lat && d.lng);

      return c.json({ heatmapData });
    } catch (error) {
      console.log(`Error fetching heatmap data: ${error}`);
      return c.json(
        { error: "Failed to fetch heatmap data" },
        500,
      );
    }
  },
);

// ============= ISSUES ROUTES =============

app.post("/make-server-55f7612f/issues", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const issueData = await c.req.json();
    const issueId = generateId();

    const issue = {
      ...issueData,
      id: issueId,
      votes: 0,
      createdAt: new Date().toISOString(),
      createdBy: user.id,
    };

    await kv.set(`issue:${issueId}`, issue);
    await logActivity(user.id, "issue_created", {
      issueId,
      title: issueData.title,
    });

    return c.json({ success: true, issue });
  } catch (error) {
    console.log(`Error creating issue: ${error}`);
    return c.json({ error: "Failed to create issue" }, 500);
  }
});

app.get("/make-server-55f7612f/issues", async (c) => {
  try {
    const issues = await kv.getByPrefix("issue:");
    issues.sort((a: any, b: any) => b.votes - a.votes);

    return c.json({ issues });
  } catch (error) {
    console.log(`Error fetching issues: ${error}`);
    return c.json({ error: "Failed to fetch issues" }, 500);
  }
});

app.post("/make-server-55f7612f/issues/:id/vote", async (c) => {
  try {
    const issueId = c.req.param("id");
    const issue = await kv.get(`issue:${issueId}`);

    if (!issue) {
      return c.json({ error: "Issue not found" }, 404);
    }

    issue.votes = (issue.votes || 0) + 1;
    await kv.set(`issue:${issueId}`, issue);

    return c.json({ success: true, issue });
  } catch (error) {
    console.log(`Error voting on issue: ${error}`);
    return c.json({ error: "Failed to vote on issue" }, 500);
  }
});

// ============= COMMUNICATION ROUTES =============

app.post("/make-server-55f7612f/communications", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const { message, targetGroup, channel, filters } =
      await c.req.json();
    const commId = generateId();

    const supporters = await kv.getByPrefix("supporter:");
    let targetSupporters = supporters;

    // Apply filters
    if (targetGroup && targetGroup !== "all") {
      targetSupporters = supporters.filter((s: any) => {
        if (targetGroup.startsWith("region:")) {
          return s.region === targetGroup.split(":")[1];
        }
        if (targetGroup.startsWith("stage:")) {
          return (
            s.engagementStage === targetGroup.split(":")[1]
          );
        }
        if (targetGroup === "volunteers") {
          return s.isVolunteer === true;
        }
        return true;
      });
    }

    // Apply additional filters
    if (filters) {
      if (filters.minLeadScore) {
        targetSupporters = targetSupporters.filter(
          (s: any) => s.leadScore >= filters.minLeadScore,
        );
      }
      if (filters.district) {
        targetSupporters = targetSupporters.filter(
          (s: any) => s.district === filters.district,
        );
      }
    }

    const communication = {
      id: commId,
      message,
      targetGroup,
      channel,
      filters,
      recipientCount: targetSupporters.length,
      sentAt: new Date().toISOString(),
      sentBy: user.id,
      status: "queued",
    };

    await kv.set(`communication:${commId}`, communication);
    await logActivity(user.id, "communication_sent", {
      commId,
      recipientCount: targetSupporters.length,
    });

    console.log(
      `Communication sent: ${commId} to ${targetSupporters.length} recipients`,
    );

    return c.json({
      success: true,
      communication,
      message: `Broadcast queued for ${targetSupporters.length} recipients`,
    });
  } catch (error) {
    console.log(`Error sending communication: ${error}`);
    return c.json(
      { error: "Failed to send communication" },
      500,
    );
  }
});

app.get("/make-server-55f7612f/communications", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const communications =
      await kv.getByPrefix("communication:");
    communications.sort(
      (a: any, b: any) =>
        new Date(b.sentAt).getTime() -
        new Date(a.sentAt).getTime(),
    );

    return c.json({ communications });
  } catch (error) {
    console.log(`Error fetching communications: ${error}`);
    return c.json(
      { error: "Failed to fetch communications" },
      500,
    );
  }
});

// ============= REPORTING ROUTES =============

app.get("/make-server-55f7612f/reports/daily", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const supporters = await kv.getByPrefix("supporter:");
    const issues = await kv.getByPrefix("issue:");
    const events = await kv.getByPrefix("event:");

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const newSupportersToday = supporters.filter(
      (s: any) => new Date(s.createdAt) >= today,
    ).length;

    const upcomingEvents = events
      .filter((e: any) => new Date(e.eventDate) > new Date())
      .slice(0, 5);

    const report = {
      date: new Date().toISOString(),
      totalSupporters: supporters.length,
      newSupportersToday,
      topIssues: issues
        .sort((a: any, b: any) => b.votes - a.votes)
        .slice(0, 5),
      engagementBreakdown: supporters.reduce(
        (acc: any, s: any) => {
          acc[s.engagementStage] =
            (acc[s.engagementStage] || 0) + 1;
          return acc;
        },
        {},
      ),
      upcomingEvents: upcomingEvents.map((e: any) => ({
        title: e.title,
        date: e.eventDate,
        rsvpCount: e.rsvps?.length || 0,
      })),
    };

    return c.json({ report });
  } catch (error) {
    console.log(`Error generating daily report: ${error}`);
    return c.json({ error: "Failed to generate report" }, 500);
  }
});

app.get("/make-server-55f7612f/reports/export", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const type = c.req.query("type") || "supporters";

    if (type === "supporters") {
      const supporters = await kv.getByPrefix("supporter:");
      const csv = generateSupportersCSV(supporters);
      return new Response(csv, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition":
            'attachment; filename="supporters.csv"',
        },
      });
    }

    return c.json({ error: "Invalid export type" }, 400);
  } catch (error) {
    console.log(`Error exporting data: ${error}`);
    return c.json({ error: "Failed to export data" }, 500);
  }
});

function generateSupportersCSV(supporters: any[]) {
  const headers = [
    "ID",
    "Name",
    "Email",
    "Phone",
    "Region",
    "District",
    "Age",
    "Gender",
    "Engagement Stage",
    "Lead Score",
    "Volunteer",
    "Created At",
  ];
  const rows = supporters.map((s) => [
    s.id,
    `${s.firstName} ${s.lastName}`,
    s.email,
    s.phone,
    s.region,
    s.district || "",
    s.age || "",
    s.gender || "",
    s.engagementStage,
    s.leadScore,
    s.isVolunteer ? "Yes" : "No",
    s.createdAt,
  ]);

  return [headers, ...rows]
    .map((row) => row.join(","))
    .join("\n");
}

// ============= ACTIVITY LOG ROUTES =============

app.get("/make-server-55f7612f/activity-logs", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const currentUser = await kv.get(`user:${user.id}`);
    if (currentUser?.role !== "admin") {
      return c.json({ error: "Admin access required" }, 403);
    }

    const logs = await kv.getByPrefix("activitylog:");
    logs.sort(
      (a: any, b: any) =>
        new Date(b.timestamp).getTime() -
        new Date(a.timestamp).getTime(),
    );

    return c.json({ logs: logs.slice(0, 100) }); // Return last 100 logs
  } catch (error) {
    console.log(`Error fetching activity logs: ${error}`);
    return c.json(
      { error: "Failed to fetch activity logs" },
      500,
    );
  }
});

// ============= PLATFORM SETTINGS =============

app.get("/make-server-55f7612f/settings", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const settings = (await kv.get("settings:platform")) || {
      defaultLanguage: "en",
      leadScoreThreshold: 50,
      autoReportSchedule: "daily",
      enabledFeatures: [
        "supporters",
        "issues",
        "events",
        "communications",
      ],
    };

    return c.json({ settings });
  } catch (error) {
    console.log(`Error fetching settings: ${error}`);
    return c.json({ error: "Failed to fetch settings" }, 500);
  }
});

app.put("/make-server-55f7612f/settings", async (c) => {
  try {
    const accessToken = c.req
      .header("Authorization")
      ?.split(" ")[1];
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(accessToken);

    if (error || !user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const currentUser = await kv.get(`user:${user.id}`);
    if (currentUser?.role !== "admin") {
      return c.json({ error: "Admin access required" }, 403);
    }

    const updates = await c.req.json();
    await kv.set("settings:platform", updates);
    await logActivity(user.id, "settings_updated", updates);

    return c.json({ success: true, settings: updates });
  } catch (error) {
    console.log(`Error updating settings: ${error}`);
    return c.json({ error: "Failed to update settings" }, 500);
  }
});

console.log("Enhanced campaign organizing server started");

Deno.serve(app.fetch);