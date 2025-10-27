import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { MessageSquare, Send, Clock, Users, Download, Mail } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { projectId } from '../utils/supabase/info';
import { useAuth } from './AuthProvider';

interface CommunicationHubProps {
  language: string;
}

interface Communication {
  id: string;
  message: string;
  targetGroup: string;
  channel: string;
  recipientCount: number;
  sentAt: string;
  sentBy: string;
}

const translations = {
  en: {
    title: 'Communication Hub',
    description: 'Broadcast messages and reports',
    sendBroadcast: 'Send Broadcast',
    message: 'Message',
    targetGroup: 'Target Group',
    channel: 'Channel',
    send: 'Send',
    cancel: 'Cancel',
    history: 'Broadcast History',
    recipients: 'recipients',
    downloadReport: 'Download Daily Report',
    noHistory: 'No broadcasts yet',
    whatsapp: 'WhatsApp',
    sms: 'SMS',
    email: 'Email',
    groups: {
      all: 'All Supporters',
      volunteers: 'Volunteers Only',
      'stage:committed': 'Committed Supporters',
      'stage:support': 'General Supporters'
    },
    messagePlaceholder: 'Type your message here...',
    broadcastSent: 'Broadcast queued successfully!'
  },
  bem: {
    title: 'Communication Hub',
    description: 'Tuma ma-message na ma-reports',
    sendBroadcast: 'Tuma Broadcast',
    message: 'Message',
    targetGroup: 'Target Group',
    channel: 'Channel',
    send: 'Tuma',
    cancel: 'Leka',
    history: 'History ya Broadcasts',
    recipients: 'bapokelela',
    downloadReport: 'Download Daily Report',
    noHistory: 'Takuli broadcasts',
    whatsapp: 'WhatsApp',
    sms: 'SMS',
    email: 'Email',
    groups: {
      all: 'Balanda Bonse',
      volunteers: 'Ma-Volunteer Fye',
      'stage:committed': 'Balanda Baipaye',
      'stage:support': 'Balanda Bonse'
    },
    messagePlaceholder: 'Lemba message yenu...',
    broadcastSent: 'Broadcast yatumwa!'
  },
  nya: {
    title: 'Communication Hub',
    description: 'Tumizani mauthenga ndi malipoti',
    sendBroadcast: 'Tumizani Broadcast',
    message: 'Uthenga',
    targetGroup: 'Target Group',
    channel: 'Channel',
    send: 'Tumizani',
    cancel: 'Lekani',
    history: 'Mbiri ya Broadcasts',
    recipients: 'olandila',
    downloadReport: 'Download Lipoti la Tsiku',
    noHistory: 'Palibe broadcasts',
    whatsapp: 'WhatsApp',
    sms: 'SMS',
    email: 'Email',
    groups: {
      all: 'Othandiza Onse',
      volunteers: 'Ma-Volunteer Okha',
      'stage:committed': 'Othandiza Odzipereka',
      'stage:support': 'Othandiza Onse'
    },
    messagePlaceholder: 'Lembani uthenga wanu...',
    broadcastSent: 'Broadcast yatumizidwa!'
  }
};

export function CommunicationHub({ language }: CommunicationHubProps) {
  const { accessToken, user } = useAuth();
  const [communications, setCommunications] = useState<Communication[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sending, setSending] = useState(false);
  
  const [broadcast, setBroadcast] = useState({
    message: '',
    targetGroup: 'all',
    channel: 'whatsapp'
  });

  const t = translations[language as keyof typeof translations] || translations.en;

  useEffect(() => {
    if (accessToken) {
      fetchCommunications();
    }
  }, [accessToken]);

  const fetchCommunications = async () => {
    if (!accessToken) return;

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/communications`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setCommunications(data.communications);
      }
    } catch (error) {
      console.error('Error fetching communications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSendBroadcast = async () => {
    if (!accessToken || !broadcast.message) return;

    setSending(true);

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/communications`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(broadcast)
      });

      const data = await response.json();

      if (response.ok) {
        alert(t.broadcastSent + ' ' + data.message);
        setDialogOpen(false);
        setBroadcast({ message: '', targetGroup: 'all', channel: 'whatsapp' });
        fetchCommunications();
      } else {
        throw new Error(data.error);
      }
    } catch (error: any) {
      console.error('Error sending broadcast:', error);
      alert('Failed to send broadcast: ' + error.message);
    } finally {
      setSending(false);
    }
  };

  const handleDownloadReport = async () => {
    if (!accessToken) return;

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/reports/daily`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        
        // Create a formatted report
        const reportText = `
DAILY CAMPAIGN REPORT
Date: ${new Date(data.report.date).toLocaleDateString()}

SUMMARY
Total Supporters: ${data.report.totalSupporters}
New Supporters Today: ${data.report.newSupportersToday}

ENGAGEMENT BREAKDOWN
${Object.entries(data.report.engagementBreakdown)
  .map(([stage, count]) => `${stage}: ${count}`)
  .join('\n')}

TOP ISSUES
${data.report.topIssues
  .map((issue: any, i: number) => `${i + 1}. ${issue.title} (${issue.votes} votes)`)
  .join('\n')}
        `.trim();

        // Download as text file
        const blob = new Blob([reportText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `campaign-report-${new Date().toISOString().split('T')[0]}.txt`;
        a.click();
        URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error('Error downloading report:', error);
      alert('Failed to download report');
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleString();
  };

  if (!accessToken) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-gray-500">
          Please log in to access communications
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex-1">
              <MessageSquare className="h-4 w-4 mr-2" />
              {t.sendBroadcast}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{t.sendBroadcast}</DialogTitle>
              <DialogDescription>Send a message to selected supporters</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>{t.message}</Label>
                <Textarea
                  value={broadcast.message}
                  onChange={(e) => setBroadcast({ ...broadcast, message: e.target.value })}
                  placeholder={t.messagePlaceholder}
                  rows={6}
                />
              </div>
              <div className="space-y-2">
                <Label>{t.targetGroup}</Label>
                <Select value={broadcast.targetGroup} onValueChange={(value) => setBroadcast({ ...broadcast, targetGroup: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t.groups.all}</SelectItem>
                    <SelectItem value="volunteers">{t.groups.volunteers}</SelectItem>
                    <SelectItem value="stage:committed">{t.groups['stage:committed']}</SelectItem>
                    <SelectItem value="stage:support">{t.groups['stage:support']}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t.channel}</Label>
                <Select value={broadcast.channel} onValueChange={(value) => setBroadcast({ ...broadcast, channel: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="whatsapp">{t.whatsapp}</SelectItem>
                    <SelectItem value="sms">{t.sms}</SelectItem>
                    <SelectItem value="email">{t.email}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setDialogOpen(false)} className="flex-1">
                  {t.cancel}
                </Button>
                <Button onClick={handleSendBroadcast} disabled={sending || !broadcast.message} className="flex-1">
                  {sending ? '...' : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      {t.send}
                    </>
                  )}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Button variant="outline" onClick={handleDownloadReport} className="flex-1">
          <Download className="h-4 w-4 mr-2" />
          {t.downloadReport}
        </Button>
      </div>

      {/* Broadcast History */}
      <Card>
        <CardHeader>
          <CardTitle>{t.history}</CardTitle>
          <CardDescription>Recent broadcasts sent to supporters</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading...</div>
          ) : communications.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p>{t.noHistory}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {communications.map((comm) => (
                <div key={comm.id} className="border rounded-lg p-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      {comm.channel === 'whatsapp' && <MessageSquare className="h-5 w-5 text-green-600" />}
                      {comm.channel === 'sms' && <MessageSquare className="h-5 w-5 text-blue-600" />}
                      {comm.channel === 'email' && <Mail className="h-5 w-5 text-purple-600" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <p className="text-sm flex-1">{comm.message}</p>
                        <Badge variant="outline" className="flex-shrink-0">
                          {comm.channel}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-gray-600">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatDate(comm.sentAt)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {comm.recipientCount} {t.recipients}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
