import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { TrendingUp, Phone, Mail, MessageSquare, Calendar, Award } from 'lucide-react';
import { projectId } from '../utils/supabase/info';
import { useAuth } from './AuthProvider';

interface EngagementTrackerProps {
  language: string;
}

const translations = {
  en: {
    title: 'Engagement Tracker',
    description: 'Track supporter interactions and progression',
    selectSupporter: 'Select Supporter',
    currentStage: 'Current Stage',
    leadScore: 'Lead Score',
    lastContact: 'Last Contact',
    contactHistory: 'Contact History',
    logContact: 'Log New Contact',
    updateStage: 'Update Stage',
    contactType: 'Contact Type',
    notes: 'Notes',
    save: 'Save',
    cancel: 'Cancel',
    phone: 'Phone Call',
    whatsapp: 'WhatsApp',
    sms: 'SMS',
    email: 'Email',
    meeting: 'In-Person Meeting',
    event: 'Event Attendance',
    noSupporter: 'Please select a supporter to track',
    noHistory: 'No contact history yet',
    stageUpdated: 'Engagement stage updated successfully!'
  },
  bem: {
    title: 'Engagement Tracker',
    description: 'Track supporter interactions',
    selectSupporter: 'Sala Mulanda',
    currentStage: 'Current Stage',
    leadScore: 'Lead Score',
    lastContact: 'Last Contact',
    contactHistory: 'Contact History',
    logContact: 'Lemba Contact',
    updateStage: 'Update Stage',
    contactType: 'Type ya Contact',
    notes: 'Notes',
    save: 'Bemba',
    cancel: 'Leka',
    phone: 'Phone Call',
    whatsapp: 'WhatsApp',
    sms: 'SMS',
    email: 'Email',
    meeting: 'Ukumonana',
    event: 'Event',
    noSupporter: 'Sala mulanda',
    noHistory: 'Takuli history',
    stageUpdated: 'Stage yabomfya!'
  },
  nya: {
    title: 'Engagement Tracker',
    description: 'Track supporter interactions',
    selectSupporter: 'Sankhani Othandiza',
    currentStage: 'Current Stage',
    leadScore: 'Lead Score',
    lastContact: 'Last Contact',
    contactHistory: 'Contact History',
    logContact: 'Lembani Contact',
    updateStage: 'Sinthani Stage',
    contactType: 'Mtundu wa Contact',
    notes: 'Zolemba',
    save: 'Sungani',
    cancel: 'Lekani',
    phone: 'Foni',
    whatsapp: 'WhatsApp',
    sms: 'SMS',
    email: 'Email',
    meeting: 'Kukumana',
    event: 'Chochitika',
    noSupporter: 'Sankhani othandiza',
    noHistory: 'Palibe mbiri',
    stageUpdated: 'Stage yasinthidwa!'
  }
};

export function EngagementTracker({ language }: EngagementTrackerProps) {
  const { accessToken } = useAuth();
  const [supporters, setSupporters] = useState<any[]>([]);
  const [selectedSupporter, setSelectedSupporter] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [stageDialogOpen, setStageDialogOpen] = useState(false);
  
  const [contactLog, setContactLog] = useState({
    type: 'phone',
    notes: ''
  });
  
  const [newStage, setNewStage] = useState('');

  const t = translations[language as keyof typeof translations] || translations.en;

  useEffect(() => {
    if (accessToken) {
      fetchSupporters();
    }
  }, [accessToken]);

  const fetchSupporters = async () => {
    if (!accessToken) return;

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/supporters`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setSupporters(data.supporters);
      }
    } catch (error) {
      console.error('Error fetching supporters:', error);
    }
  };

  const handleLogContact = async () => {
    if (!selectedSupporter || !accessToken) return;

    setLoading(true);
    try {
      const contactHistory = selectedSupporter.contactHistory || [];
      contactHistory.unshift({
        date: new Date().toISOString(),
        type: contactLog.type,
        notes: contactLog.notes
      });

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/supporters/${selectedSupporter.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          contactHistory,
          lastContactDate: new Date().toISOString()
        })
      });

      if (response.ok) {
        const data = await response.json();
        setSelectedSupporter(data.supporter);
        setDialogOpen(false);
        setContactLog({ type: 'phone', notes: '' });
        fetchSupporters();
      }
    } catch (error) {
      console.error('Error logging contact:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStage = async () => {
    if (!selectedSupporter || !accessToken || !newStage) return;

    setLoading(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/supporters/${selectedSupporter.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          engagementStage: newStage
        })
      });

      if (response.ok) {
        const data = await response.json();
        setSelectedSupporter(data.supporter);
        setStageDialogOpen(false);
        alert(t.stageUpdated);
        fetchSupporters();
      }
    } catch (error) {
      console.error('Error updating stage:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStageColor = (stage: string) => {
    const colors: Record<string, string> = {
      unaware: 'bg-gray-100 text-gray-800',
      awareness: 'bg-blue-100 text-blue-800',
      interest: 'bg-green-100 text-green-800',
      engaged: 'bg-yellow-100 text-yellow-800',
      support: 'bg-orange-100 text-orange-800',
      committed: 'bg-red-100 text-red-800'
    };
    return colors[stage] || colors.awareness;
  };

  const getContactIcon = (type: string) => {
    switch (type) {
      case 'phone': return <Phone className="h-4 w-4" />;
      case 'whatsapp': return <MessageSquare className="h-4 w-4" />;
      case 'email': return <Mail className="h-4 w-4" />;
      case 'meeting': return <Calendar className="h-4 w-4" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  if (!accessToken) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-gray-500">
          Please log in to access engagement tracker
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{t.title}</CardTitle>
          <CardDescription>{t.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{t.selectSupporter}</Label>
              <Select 
                value={selectedSupporter?.id || ''} 
                onValueChange={(id) => {
                  const supporter = supporters.find(s => s.id === id);
                  setSelectedSupporter(supporter);
                  setNewStage(supporter?.engagementStage || '');
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a supporter" />
                </SelectTrigger>
                <SelectContent>
                  {supporters.map(s => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.firstName} {s.lastName} - {s.region}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {!selectedSupporter ? (
              <div className="text-center py-12 text-gray-500">
                {t.noSupporter}
              </div>
            ) : (
              <div className="space-y-6">
                {/* Supporter Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-sm text-gray-600 mb-1">{t.currentStage}</div>
                      <Badge className={getStageColor(selectedSupporter.engagementStage)}>
                        {selectedSupporter.engagementStage}
                      </Badge>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-sm text-gray-600 mb-1">{t.leadScore}</div>
                      <div className="flex items-center gap-2">
                        <Award className="h-5 w-5 text-yellow-600" />
                        <span className="text-2xl">{selectedSupporter.leadScore}</span>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-sm text-gray-600 mb-1">{t.lastContact}</div>
                      <div className="text-sm">
                        {selectedSupporter.lastContactDate 
                          ? new Date(selectedSupporter.lastContactDate).toLocaleDateString()
                          : 'Never'}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="flex-1">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        {t.logContact}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{t.logContact}</DialogTitle>
                        <DialogDescription>
                          Record interaction with {selectedSupporter.firstName}
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label>{t.contactType}</Label>
                          <Select value={contactLog.type} onValueChange={(value) => setContactLog({ ...contactLog, type: value })}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="phone">{t.phone}</SelectItem>
                              <SelectItem value="whatsapp">{t.whatsapp}</SelectItem>
                              <SelectItem value="sms">{t.sms}</SelectItem>
                              <SelectItem value="email">{t.email}</SelectItem>
                              <SelectItem value="meeting">{t.meeting}</SelectItem>
                              <SelectItem value="event">{t.event}</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>{t.notes}</Label>
                          <Textarea
                            value={contactLog.notes}
                            onChange={(e) => setContactLog({ ...contactLog, notes: e.target.value })}
                            rows={4}
                          />
                        </div>
                        <div className="flex gap-3">
                          <Button variant="outline" onClick={() => setDialogOpen(false)} className="flex-1">
                            {t.cancel}
                          </Button>
                          <Button onClick={handleLogContact} disabled={loading} className="flex-1">
                            {loading ? '...' : t.save}
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Dialog open={stageDialogOpen} onOpenChange={setStageDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="flex-1">
                        {t.updateStage}
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{t.updateStage}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <Select value={newStage} onValueChange={setNewStage}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="unaware">Unaware</SelectItem>
                            <SelectItem value="awareness">Awareness</SelectItem>
                            <SelectItem value="interest">Interest</SelectItem>
                            <SelectItem value="engaged">Engaged</SelectItem>
                            <SelectItem value="support">Support</SelectItem>
                            <SelectItem value="committed">Committed</SelectItem>
                          </SelectContent>
                        </Select>
                        <div className="flex gap-3">
                          <Button variant="outline" onClick={() => setStageDialogOpen(false)} className="flex-1">
                            {t.cancel}
                          </Button>
                          <Button onClick={handleUpdateStage} disabled={loading} className="flex-1">
                            {loading ? '...' : t.save}
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Contact History */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">{t.contactHistory}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!selectedSupporter.contactHistory || selectedSupporter.contactHistory.length === 0 ? (
                      <div className="text-center py-8 text-gray-500">{t.noHistory}</div>
                    ) : (
                      <div className="space-y-3">
                        {selectedSupporter.contactHistory.map((contact: any, index: number) => (
                          <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                            <div className="mt-1">{getContactIcon(contact.type)}</div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-sm capitalize">{contact.type}</span>
                                <span className="text-xs text-gray-500">
                                  {new Date(contact.date).toLocaleString()}
                                </span>
                              </div>
                              {contact.notes && (
                                <p className="text-sm text-gray-600">{contact.notes}</p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
