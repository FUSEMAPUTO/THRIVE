import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Calendar, MapPin, Users, Plus, Clock } from 'lucide-react';
import { projectId } from '../utils/supabase/info';
import { useAuth } from './AuthProvider';

interface EventManagementProps {
  language: string;
}

const translations = {
  en: {
    title: 'Events & Mobilization',
    description: 'Create and manage campaign events',
    createEvent: 'Create Event',
    eventTitle: 'Event Title',
    eventDescription: 'Description',
    eventDate: 'Date & Time',
    location: 'Location',
    expectedAttendance: 'Expected Attendance',
    create: 'Create',
    cancel: 'Cancel',
    rsvps: 'RSVPs',
    upcoming: 'Upcoming',
    past: 'Past',
    noEvents: 'No events yet'
  },
  bem: {
    title: 'Ma-Events',
    description: 'Create na manage events',
    createEvent: 'Create Event',
    eventTitle: 'Title',
    eventDescription: 'Description',
    eventDate: 'Date',
    location: 'Ubushiku',
    expectedAttendance: 'Expected Attendance',
    create: 'Create',
    cancel: 'Leka',
    rsvps: 'RSVPs',
    upcoming: 'Ifyaikesa',
    past: 'Fyapita',
    noEvents: 'Takuli events'
  },
  nya: {
    title: 'Zochitika',
    description: 'Create ndi manage zochitika',
    createEvent: 'Create Event',
    eventTitle: 'Mutu',
    eventDescription: 'Tsandulidwe',
    eventDate: 'Tsiku',
    location: 'Malo',
    expectedAttendance: 'Expected Attendance',
    create: 'Pangani',
    cancel: 'Lekani',
    rsvps: 'RSVPs',
    upcoming: 'Zikubwera',
    past: 'Zadutsa',
    noEvents: 'Palibe zochitika'
  }
};

export function EventManagement({ language }: EventManagementProps) {
  const { accessToken } = useAuth();
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    eventDate: '',
    location: '',
    expectedAttendance: ''
  });

  const t = translations[language as keyof typeof translations] || translations.en;

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/events`);

      if (response.ok) {
        const data = await response.json();
        setEvents(data.events);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const handleCreateEvent = async () => {
    if (!accessToken || !newEvent.title) return;

    setLoading(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/events`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          ...newEvent,
          expectedAttendance: parseInt(newEvent.expectedAttendance) || 0
        })
      });

      if (response.ok) {
        setDialogOpen(false);
        setNewEvent({ title: '', description: '', eventDate: '', location: '', expectedAttendance: '' });
        fetchEvents();
      }
    } catch (error) {
      console.error('Error creating event:', error);
    } finally {
      setLoading(false);
    }
  };

  const upcomingEvents = events.filter(e => new Date(e.eventDate) > new Date());
  const pastEvents = events.filter(e => new Date(e.eventDate) <= new Date());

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
                  {t.createEvent}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t.createEvent}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>{t.eventTitle}</Label>
                    <Input
                      value={newEvent.title}
                      onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t.eventDescription}</Label>
                    <Textarea
                      value={newEvent.description}
                      onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t.eventDate}</Label>
                    <Input
                      type="datetime-local"
                      value={newEvent.eventDate}
                      onChange={(e) => setNewEvent({ ...newEvent, eventDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t.location}</Label>
                    <Input
                      value={newEvent.location}
                      onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t.expectedAttendance}</Label>
                    <Input
                      type="number"
                      min="0"
                      value={newEvent.expectedAttendance}
                      onChange={(e) => setNewEvent({ ...newEvent, expectedAttendance: e.target.value })}
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => setDialogOpen(false)} className="flex-1">
                      {t.cancel}
                    </Button>
                    <Button onClick={handleCreateEvent} disabled={loading || !newEvent.title} className="flex-1">
                      {loading ? '...' : t.create}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Upcoming Events */}
          <div>
            <h3 className="mb-4">{t.upcoming}</h3>
            {upcomingEvents.length === 0 ? (
              <div className="text-center py-8 text-gray-500">{t.noEvents}</div>
            ) : (
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <Card key={event.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="mb-2">{event.title}</h4>
                          {event.description && (
                            <p className="text-sm text-gray-600 mb-3">{event.description}</p>
                          )}
                          <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(event.eventDate).toLocaleString()}
                            </span>
                            {event.location && (
                              <span className="flex items-center gap-1">
                                <MapPin className="h-4 w-4" />
                                {event.location}
                              </span>
                            )}
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {event.rsvps?.length || 0} {t.rsvps}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Past Events */}
          {pastEvents.length > 0 && (
            <div>
              <h3 className="mb-4">{t.past}</h3>
              <div className="space-y-3">
                {pastEvents.slice(0, 5).map((event) => (
                  <Card key={event.id} className="opacity-60">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="mb-2">{event.title}</h4>
                          <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(event.eventDate).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {event.rsvps?.length || 0} attended
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
