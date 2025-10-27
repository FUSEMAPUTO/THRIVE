# 🌟 THRIVE Platform

**Together We THRIVE**  
*Empowering Communities. Amplifying Voices. Building a Better Tomorrow.*

---

## Overview

THRIVE is a comprehensive digital ecosystem for recruiting, organizing, and activating political supporters across Zambia. Built with cultural sensitivity and local context, it provides powerful tools to connect communities, track engagement, and create real change.

---

## 🚀 Quick Start

### First Time Users

1. **Open the Platform** - You'll see the THRIVE landing page
2. **Choose Your Path:**
   - **Join as a Supporter** → Register in 5 minutes, no account needed
   - **Campaign Dashboard** → Admin login for campaign organizers

### For Campaign Organizers

1. Click **"Access Dashboard"** on the landing page
2. Use **"Sign Up"** tab to create your admin account
3. Access all 10 platform features:
   - Dashboard, Supporters, Engagement, Issues, Communications
   - Content Hub, Events, Volunteers, Analytics, Admin Panel

📚 **Read the [Quick Start Guide](./QUICK_START_GUIDE.md) for detailed instructions**

---

## ✨ Key Features

### 🗳️ Supporter Management
- Capture identity, location, household, and occupation details
- Track civic awareness and political engagement stages
- Lead scoring algorithm: Awareness → Interest → Support → Advocate → Vote
- Export data to CSV for external analysis

### 📊 Real-Time Analytics
- Live dashboard with supporter growth metrics
- Regional impact visualization
- Engagement funnel tracking
- Demographics breakdown
- Community issues ranking

### 📱 Community Engagement
- Multi-channel registration (online forms, QR codes, Facebook/Instagram integration)
- 4-step registration process optimized for mobile
- Automatic lead scoring and stage assignment
- Track supporter journey from awareness to action

### 💬 Communication Tools
- WhatsApp, SMS, and Email broadcasts
- Targeted messaging by region, stage, or demographics
- Automated daily/weekly reports to campaign leadership
- Template library for quick messaging

### 🎯 Event Management
- Create and manage campaign events
- Track RSVPs and attendance
- Send event reminders and updates
- Measure event impact on engagement

### 👥 Volunteer Management
- Recruit and organize volunteer teams
- Assign tasks and track completion
- Volunteer leaderboards and recognition
- Region-based volunteer coordination

### 📈 Engagement Tracking
- Individual supporter engagement history
- Log phone calls, meetings, and door knocks
- Update supporter stages based on interactions
- View complete supporter timeline

### 🌍 Multilingual Support
- **English** - Primary language
- **Bemba** - Northern/Copperbelt regions
- **Nyanja** - Eastern/Southern regions
- Culturally aligned translations
- Language switcher on all screens

---

## 🎨 Brand Identity

### Colors
- **THRIVE Blue:** Trust, leadership, stability
- **THRIVE Orange:** Energy, passion, action
- **Success Green:** Growth, positive change

### Mission
A movement that puts people first — connecting communities, tracking engagement, and creating real change across Zambia.

### Tagline
"Empowering Communities. Amplifying Voices. Building a Better Tomorrow."

📚 **See [THRIVE Branding Guide](./THRIVE_BRANDING.md) for complete brand guidelines**

---

## 🏗️ Technical Architecture

### Frontend
- **React** with TypeScript
- **Tailwind CSS** for styling
- **Shadcn/UI** component library
- **Recharts** for data visualization
- **Lucide Icons** for UI elements

### Backend
- **Supabase** for database and authentication
- **Row Level Security (RLS)** for data protection
- **Edge Functions** for serverless API endpoints
- **Real-time subscriptions** for live updates

### Database Schema
- **supporters** - Voter/community member data
- **engagements** - Interaction tracking
- **events** - Campaign events
- **volunteers** - Volunteer management
- **broadcasts** - Communication logs
- **content** - Media library
- **issues** - Community priorities
- **users** - Admin accounts
- **activity_logs** - Audit trail

---

## 📱 Platform Components

### Landing Page
Stunning hero section with THRIVE branding, two-path navigation (supporter vs admin), feature highlights, and community photography.

### Supporter Registration Form
4-step mobile-optimized form:
1. Personal Info (name, age, gender)
2. Demographics (occupation, education, household)
3. Location & Contact (phone, region, district, ward)
4. Political Engagement (voting interest, community involvement, key issues)

### Admin Dashboard
10 comprehensive tabs:
1. **Dashboard** - Overview & KPIs
2. **Supporters** - Database management
3. **Engagement** - Individual tracking
4. **Issues** - Community priorities ranking
5. **Communications** - Broadcast tools
6. **Content** - Media library
7. **Events** - Event management
8. **Volunteers** - Team coordination
9. **Analytics** - Charts & reports
10. **Admin** - User management & settings

---

## 🔐 Security & Privacy

- **Row Level Security** on all database tables
- **Secure authentication** via Supabase Auth
- **Role-based access control** (Admin vs Viewer)
- **Activity logging** for accountability
- **Data export controls** for sensitive information
- **No PII in client-side code** - all sensitive data server-side

⚠️ **Note:** THRIVE is not designed for collecting highly sensitive PII or financial data. Use for political organizing and community engagement only.

---

## 📊 Lead Scoring Algorithm

Every supporter receives a score from 0-100 based on:

| Factor | Weight | Description |
|--------|--------|-------------|
| Engagement Stage | 40% | Unaware (0) → Committed (40) |
| Demographics | 15% | Age, education, household size |
| Civic Engagement | 20% | Voting interest, community involvement |
| Recent Activity | 15% | Last contact date, frequency |
| Volunteer Status | 10% | Active volunteer bonus |

**Score Ranges:**
- **70-100:** High priority - Ready for mobilization
- **50-69:** Medium priority - Good for phone banking
- **30-49:** Low priority - Needs more engagement
- **0-29:** Awareness stage - Content distribution

---

## 🌍 Regional Coverage

Currently supporting all **10 provinces** and **116+ districts** across Zambia:
- Central, Copperbelt, Eastern, Luapula, Lusaka
- Muchinga, Northern, North-Western, Southern, Western

---

## 📈 Success Metrics

Track platform impact through:
- **Total Supporters** registered
- **Growth Rate** (daily, weekly, monthly)
- **Engagement Rate** (% moving through funnel)
- **Regional Distribution** (supporters per district)
- **Event Attendance** (RSVPs vs actual)
- **Volunteer Participation** (active vs inactive)
- **Communication Reach** (broadcast open/response rates)

---

## 🛠️ Development

### File Structure
```
/
├── App.tsx                 # Main app component
├── components/
│   ├── LandingPage.tsx     # Hero & two-path navigation
│   ├── Login.tsx           # Admin authentication
│   ├── Dashboard.tsx       # Main dashboard
│   ├── SupporterForm.tsx   # Registration form
│   ├── SupporterList.tsx   # Database view
│   ├── EngagementTracker.tsx
│   ├── CommunicationHub.tsx
│   ├── EventManagement.tsx
│   ├── VolunteerManagement.tsx
│   ├── ContentHub.tsx
│   ├── IssuesRanking.tsx
│   ├── AdminPanel.tsx
│   ├── FunnelVisualizer.tsx
│   └── ui/                 # Shadcn components
├── supabase/functions/     # Backend API
├── styles/globals.css      # Global styles
└── utils/                  # Utilities
```

### Environment Setup
1. Clone the repository
2. Install dependencies: `npm install`
3. Set up Supabase project
4. Configure environment variables
5. Run migrations for database schema
6. Start development server: `npm run dev`

---

## 📚 Documentation

- **[Quick Start Guide](./QUICK_START_GUIDE.md)** - Get started in 5 minutes
- **[Navigation Guide](./NAVIGATION_GUIDE.md)** - Visual flow charts
- **[Platform Overview](./PLATFORM_OVERVIEW.md)** - Complete feature docs
- **[THRIVE Branding](./THRIVE_BRANDING.md)** - Brand guidelines

---

## 🤝 Support

### For Users
- Check the **Quick Start Guide** for common tasks
- Use the in-platform language switcher for local languages
- Contact campaign administrators for support

### For Administrators
- Review **Platform Overview** for detailed feature documentation
- Check **Admin Panel → Activity Logs** for troubleshooting
- Export data regularly for backup

---

## 🎯 Roadmap

### Phase 1: Core Platform ✅ Complete
- Supporter registration and database
- Admin dashboard with analytics
- Communication tools
- Event management
- Volunteer coordination

### Phase 2: Advanced Features (Coming Soon)
- Mobile app for field organizers
- Offline data collection
- Advanced reporting and forecasting
- Integration with voter registration databases
- Canvassing route optimization
- WhatsApp bot integration

### Phase 3: Scale & Expansion
- Multi-campaign support
- API for third-party integrations
- Advanced AI for supporter prediction
- SMS short code integration
- Payment processing for donations

---

## 🌟 About THRIVE

THRIVE was built specifically for Zambian political organizing, with deep understanding of:
- Local languages and dialects
- Regional cultural differences
- Infrastructure challenges (connectivity, mobile-first)
- Political engagement patterns
- Community organizing best practices

**Built for Zambia. Powered by community.** 🇿🇲

---

## 📄 License

© 2025 THRIVE Platform. All rights reserved.

---

## 🙏 Acknowledgments

Built with care for organizers, supporters, and communities working to create positive change across Zambia.

**Together We THRIVE.** 🌟
