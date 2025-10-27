import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { TrendingDown } from 'lucide-react';
import { projectId } from '../utils/supabase/info';
import { useAuth } from './AuthProvider';

interface FunnelVisualizerProps {
  language: string;
}

const translations = {
  en: {
    title: 'Engagement Funnel',
    description: 'Supporter journey visualization',
    unaware: 'Unaware',
    awareness: 'Awareness',
    interest: 'Interest',
    engaged: 'Engaged',
    support: 'Support',
    committed: 'Committed',
    conversionRate: 'Conversion Rate'
  },
  bem: {
    title: 'Engagement Funnel',
    description: 'Supporter journey',
    unaware: 'Unaware',
    awareness: 'Ukwishiba',
    interest: 'Interest',
    engaged: 'Engaged',
    support: 'Balanda',
    committed: 'Baipaye',
    conversionRate: 'Conversion Rate'
  },
  nya: {
    title: 'Engagement Funnel',
    description: 'Supporter journey',
    unaware: 'Unaware',
    awareness: 'Kudziwa',
    interest: 'Chidwi',
    engaged: 'Engaged',
    support: 'Othandiza',
    committed: 'Odzipereka',
    conversionRate: 'Conversion Rate'
  }
};

export function FunnelVisualizer({ language }: FunnelVisualizerProps) {
  const { accessToken } = useAuth();
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const t = translations[language as keyof typeof translations] || translations.en;

  useEffect(() => {
    if (accessToken) {
      fetchAnalytics();
    }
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

  if (loading || !analytics) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-gray-500">
          Loading funnel...
        </CardContent>
      </Card>
    );
  }

  const stages = [
    { key: 'unaware', label: t.unaware, color: 'bg-gray-400' },
    { key: 'awareness', label: t.awareness, color: 'bg-blue-500' },
    { key: 'interest', label: t.interest, color: 'bg-green-500' },
    { key: 'engaged', label: t.engaged, color: 'bg-yellow-500' },
    { key: 'support', label: t.support, color: 'bg-orange-500' },
    { key: 'committed', label: t.committed, color: 'bg-red-500' }
  ];

  const maxCount = Math.max(...stages.map(s => analytics.engagementStages[s.key] || 0));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <TrendingDown className="h-5 w-5" />
          <div>
            <CardTitle>{t.title}</CardTitle>
            <CardDescription>{t.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {stages.map((stage, index) => {
            const count = analytics.engagementStages[stage.key] || 0;
            const percentage = maxCount > 0 ? (count / maxCount) * 100 : 0;
            const prevCount = index > 0 ? (analytics.engagementStages[stages[index - 1].key] || 0) : count;
            const conversionRate = prevCount > 0 ? ((count / prevCount) * 100).toFixed(1) : '100.0';

            return (
              <div key={stage.key} className="relative">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-32 text-sm">{stage.label}</div>
                  <div className="flex-1">
                    <div 
                      className={`${stage.color} text-white px-4 py-3 rounded transition-all duration-500 flex items-center justify-between`}
                      style={{ width: `${Math.max(percentage, 15)}%` }}
                    >
                      <span>{count}</span>
                      {index > 0 && (
                        <span className="text-xs opacity-90">{conversionRate}%</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Tip:</strong> Focus on converting supporters from Awareness → Interest and Interest → Engaged stages for maximum impact.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
