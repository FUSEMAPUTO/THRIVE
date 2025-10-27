import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { ThumbsUp, Plus, AlertCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { useAuth } from './AuthProvider';

interface IssuesRankingProps {
  language: string;
}

interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  region?: string;
  votes: number;
  createdAt: string;
}

const translations = {
  en: {
    title: 'Community Issues',
    description: 'Track and prioritize community concerns',
    addIssue: 'Add Issue',
    issueTitle: 'Issue Title',
    issueDescription: 'Description',
    category: 'Category',
    region: 'Region (Optional)',
    submit: 'Submit Issue',
    cancel: 'Cancel',
    votes: 'votes',
    vote: 'Vote',
    noIssues: 'No issues yet. Add the first one!',
    categories: {
      infrastructure: 'Infrastructure',
      healthcare: 'Healthcare',
      education: 'Education',
      economy: 'Economy',
      agriculture: 'Agriculture',
      water: 'Water & Sanitation',
      other: 'Other'
    }
  },
  bem: {
    title: 'Ifikafika fya Mu Community',
    description: 'Track na prioritize ifikafika',
    addIssue: 'Ongela Ikafika',
    issueTitle: 'Ishina lya Kafika',
    issueDescription: 'Description',
    category: 'Category',
    region: 'Region',
    submit: 'Tuma',
    cancel: 'Leka',
    votes: 'ma-votes',
    vote: 'Vote',
    noIssues: 'Takuli ifikafika. Ongela eka!',
    categories: {
      infrastructure: 'Infrastructure',
      healthcare: 'Healthcare',
      education: 'Education',
      economy: 'Economy',
      agriculture: 'Ulimi',
      water: 'Amenshi',
      other: 'Ifimbi'
    }
  },
  nya: {
    title: 'Mavuto a m\'Dera',
    description: 'Track ndi prioritize mavuto',
    addIssue: 'Onjezani Vuto',
    issueTitle: 'Mutu wa Vuto',
    issueDescription: 'Tsandulidwe',
    category: 'Category',
    region: 'Region',
    submit: 'Tumizani',
    cancel: 'Lekani',
    votes: 'ma-votes',
    vote: 'Vote',
    noIssues: 'Palibe mavuto. Onjezani woyamba!',
    categories: {
      infrastructure: 'Infrastructure',
      healthcare: 'Chipatala',
      education: 'Maphunziro',
      economy: 'Chuma',
      agriculture: 'Ulimi',
      water: 'Madzi',
      other: 'Zina'
    }
  }
};

export function IssuesRanking({ language }: IssuesRankingProps) {
  const { accessToken } = useAuth();
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const [newIssue, setNewIssue] = useState({
    title: '',
    description: '',
    category: 'infrastructure',
    region: ''
  });

  const t = translations[language as keyof typeof translations] || translations.en;

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/issues`, {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setIssues(data.issues);
      }
    } catch (error) {
      console.error('Error fetching issues:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitIssue = async () => {
    if (!accessToken || !newIssue.title) return;

    setSubmitting(true);

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/issues`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(newIssue)
      });

      if (response.ok) {
        setDialogOpen(false);
        setNewIssue({ title: '', description: '', category: 'infrastructure', region: '' });
        fetchIssues();
      }
    } catch (error) {
      console.error('Error submitting issue:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleVote = async (issueId: string) => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/issues/${issueId}/vote`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });

      if (response.ok) {
        fetchIssues();
      }
    } catch (error) {
      console.error('Error voting on issue:', error);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      infrastructure: 'bg-orange-100 text-orange-800',
      healthcare: 'bg-red-100 text-red-800',
      education: 'bg-blue-100 text-blue-800',
      economy: 'bg-green-100 text-green-800',
      agriculture: 'bg-yellow-100 text-yellow-800',
      water: 'bg-cyan-100 text-cyan-800',
      other: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors.other;
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading issues...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{t.title}</CardTitle>
            <CardDescription>{t.description}</CardDescription>
          </div>
          {accessToken && (
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  {t.addIssue}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t.addIssue}</DialogTitle>
                  <DialogDescription>Add a new community issue to track</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>{t.issueTitle}</Label>
                    <Input
                      value={newIssue.title}
                      onChange={(e) => setNewIssue({ ...newIssue, title: e.target.value })}
                      placeholder="e.g., Poor road conditions in district center"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t.issueDescription}</Label>
                    <Textarea
                      value={newIssue.description}
                      onChange={(e) => setNewIssue({ ...newIssue, description: e.target.value })}
                      placeholder="Provide more details..."
                      rows={4}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t.category}</Label>
                    <select
                      className="w-full border rounded-md p-2"
                      value={newIssue.category}
                      onChange={(e) => setNewIssue({ ...newIssue, category: e.target.value })}
                    >
                      {Object.entries(t.categories).map(([key, label]) => (
                        <option key={key} value={key}>{label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>{t.region}</Label>
                    <Input
                      value={newIssue.region}
                      onChange={(e) => setNewIssue({ ...newIssue, region: e.target.value })}
                      placeholder="Optional"
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => setDialogOpen(false)} className="flex-1">
                      {t.cancel}
                    </Button>
                    <Button onClick={handleSubmitIssue} disabled={submitting || !newIssue.title} className="flex-1">
                      {submitting ? '...' : t.submit}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {issues.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-gray-500">
            <AlertCircle className="h-12 w-12 mb-4" />
            <p>{t.noIssues}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {issues.map((issue, index) => (
              <div key={issue.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="flex flex-col items-center gap-1 min-w-[60px]">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleVote(issue.id)}
                      className="h-8 w-8 p-0"
                    >
                      <ThumbsUp className="h-4 w-4" />
                    </Button>
                    <span className="text-sm">{issue.votes}</span>
                    <span className="text-xs text-gray-500">{t.votes}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg">#{index + 1}</span>
                          <h4 className="flex-1">{issue.title}</h4>
                        </div>
                        {issue.description && (
                          <p className="text-sm text-gray-600 mb-3">{issue.description}</p>
                        )}
                        <div className="flex flex-wrap gap-2">
                          <Badge className={getCategoryColor(issue.category)}>
                            {t.categories[issue.category as keyof typeof t.categories] || issue.category}
                          </Badge>
                          {issue.region && (
                            <Badge variant="outline">{issue.region}</Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
