import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Users, TrendingUp, Award, UserCheck, MapPin, BarChart3, Download } from 'lucide-react';
import { Button } from './ui/button';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { projectId } from '../utils/supabase/info';
import { useAuth } from './AuthProvider';

interface DashboardProps {
  language: string;
}

interface Analytics {
  totalSupporters: number;
  engagementStages: Record<string, number>;
  regionBreakdown: Record<string, number>;
  averageLeadScore: number;
  volunteerCount: number;
  growthRate: number;
  last7DaysCount: number;
  ageGroups?: Record<string, number>;
  genderBreakdown?: Record<string, number>;
  engagementTimeline?: Array<{ date: string; count: number }>;
}

const translations = {
  en: {
    title: 'Campaign Dashboard',
    overview: 'Overview',
    totalSupporters: 'Total Supporters',
    weeklyGrowth: 'Weekly Growth',
    averageScore: 'Avg Lead Score',
    volunteers: 'Active Volunteers',
    engagementStages: 'Engagement Pipeline',
    awareness: 'Awareness',
    interest: 'Interest',
    support: 'Support',
    committed: 'Committed',
    regionalImpact: 'Regional Impact',
    topRegions: 'Top Regions'
  },
  bem: {
    title: 'Kampeni Dashboard',
    overview: 'Ukutalika',
    totalSupporters: 'Abalanda Bonse',
    weeklyGrowth: 'Ukukula kwa Wiki',
    averageScore: 'Lead Score ya Pakati',
    volunteers: 'Ma-Volunteer',
    engagementStages: 'Engagement Pipeline',
    awareness: 'Ukwishiba',
    interest: 'Interest',
    support: 'Abalanda',
    committed: 'Abaipaye',
    regionalImpact: 'Regional Impact',
    topRegions: 'Ma-Region Ayaposa'
  },
  nya: {
    title: 'Kampeni Dashboard',
    overview: 'Chiyambi',
    totalSupporters: 'Othandiza Onse',
    weeklyGrowth: 'Kukula kwa Sabata',
    averageScore: 'Lead Score Yapakati',
    volunteers: 'Ma-Volunteer',
    engagementStages: 'Engagement Pipeline',
    awareness: 'Kudziwa',
    interest: 'Chidwi',
    support: 'Othandiza',
    committed: 'Odzipereka',
    regionalImpact: 'Regional Impact',
    topRegions: 'Ma-Region Apamwamba'
  }
};

export function Dashboard({ language }: DashboardProps) {
  const { accessToken } = useAuth();
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  const t = translations[language as keyof typeof translations] || translations.en;

  useEffect(() => {
    fetchAnalytics();
    const interval = setInterval(fetchAnalytics, 30000); // Refresh every 30s
    return () => clearInterval(interval);
  }, [accessToken]);

  const fetchAnalytics = async () => {
    if (!accessToken) return;

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/analytics`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setAnalytics(data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading analytics...</div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">No data available</div>
      </div>
    );
  }

  const topRegions = Object.entries(analytics.regionBreakdown)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const handleExport = async () => {
    if (!accessToken) return;

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/reports/export?type=supporters`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `supporters-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error('Error exporting data:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="tracking-tight">{t.title}</h2>
          <p className="text-muted-foreground">{t.overview}</p>
        </div>
        <Button variant="outline" onClick={handleExport}>
          <Download className="h-4 w-4 mr-2" />
          Export Data
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">{t.totalSupporters}</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="tracking-tight">{analytics.totalSupporters.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              +{analytics.last7DaysCount} this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">{t.weeklyGrowth}</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="tracking-tight">
              {analytics.growthRate > 0 ? '+' : ''}{analytics.growthRate}%
            </div>
            <p className="text-xs text-muted-foreground">
              vs previous week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">{t.averageScore}</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="tracking-tight">{analytics.averageLeadScore}/100</div>
            <p className="text-xs text-muted-foreground">
              Lead quality score
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">{t.volunteers}</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="tracking-tight">{analytics.volunteerCount}</div>
            <p className="text-xs text-muted-foreground">
              Ready to help
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Engagement Pipeline */}
      <Card>
        <CardHeader>
          <CardTitle>{t.engagementStages}</CardTitle>
          <CardDescription>Supporter journey progression</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { key: 'awareness', label: t.awareness, color: 'bg-blue-500' },
              { key: 'interest', label: t.interest, color: 'bg-green-500' },
              { key: 'support', label: t.support, color: 'bg-yellow-500' },
              { key: 'committed', label: t.committed, color: 'bg-red-500' }
            ].map(({ key, label, color }) => {
              const count = analytics.engagementStages[key] || 0;
              const percentage = analytics.totalSupporters > 0
                ? (count / analytics.totalSupporters) * 100
                : 0;

              return (
                <div key={key}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm">{label}</span>
                    <span className="text-sm">{count} ({percentage.toFixed(1)}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${color} h-2 rounded-full transition-all`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Regional Impact */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            {t.regionalImpact}
          </CardTitle>
          <CardDescription>{t.topRegions}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {topRegions.map(([region, count]) => {
              const percentage = analytics.totalSupporters > 0
                ? ((count as number) / analytics.totalSupporters) * 100
                : 0;

              return (
                <div key={region} className="flex items-center gap-4">
                  <div className="w-32 text-sm">{region}</div>
                  <div className="flex-1">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="w-20 text-right text-sm">{count as number}</div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Engagement Timeline */}
      {analytics.engagementTimeline && analytics.engagementTimeline.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Supporter Growth (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics.engagementTimeline}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="count" stroke="#3b82f6" name="New Supporters" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Demographics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Age Groups */}
        {analytics.ageGroups && Object.keys(analytics.ageGroups).length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Age Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={Object.entries(analytics.ageGroups).map(([name, value]) => ({ name, value }))}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {Object.entries(analytics.ageGroups).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Gender Breakdown */}
        {analytics.genderBreakdown && Object.keys(analytics.genderBreakdown).length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Gender Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={Object.entries(analytics.genderBreakdown).map(([name, value]) => ({ name, value }))}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
