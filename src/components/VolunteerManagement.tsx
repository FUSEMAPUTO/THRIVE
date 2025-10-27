import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { UserCheck, Plus, CheckCircle, Clock, XCircle } from 'lucide-react';
import { projectId } from '../utils/supabase/info';
import { useAuth } from './AuthProvider';

interface VolunteerManagementProps {
  language: string;
}

const translations = {
  en: {
    title: 'Volunteer Management',
    description: 'Recruit, assign, and track volunteers',
    registerVolunteer: 'Register Volunteer',
    name: 'Full Name',
    phone: 'Phone',
    email: 'Email',
    skills: 'Skills/Interests',
    availability: 'Availability',
    register: 'Register',
    cancel: 'Cancel',
    assignTask: 'Assign Task',
    taskTitle: 'Task',
    taskDescription: 'Description',
    dueDate: 'Due Date',
    assign: 'Assign',
    volunteers: 'Volunteers',
    tasks: 'Tasks',
    status: 'Status',
    pending: 'Pending',
    inProgress: 'In Progress',
    completed: 'Completed',
    hoursLogged: 'Hours Logged',
    noVolunteers: 'No volunteers registered yet'
  },
  bem: {
    title: 'Volunteer Management',
    description: 'Manage ma-volunteers',
    registerVolunteer: 'Lembela Volunteer',
    name: 'Ishina',
    phone: 'Phone',
    email: 'Email',
    skills: 'Skills',
    availability: 'Availability',
    register: 'Lembela',
    cancel: 'Leka',
    assignTask: 'Assign Task',
    taskTitle: 'Task',
    taskDescription: 'Description',
    dueDate: 'Due Date',
    assign: 'Assign',
    volunteers: 'Ma-Volunteers',
    tasks: 'Ma-Tasks',
    status: 'Status',
    pending: 'Pending',
    inProgress: 'In Progress',
    completed: 'Completed',
    hoursLogged: 'Hours',
    noVolunteers: 'Takuli volunteers'
  },
  nya: {
    title: 'Volunteer Management',
    description: 'Manage ma-volunteers',
    registerVolunteer: 'Lembani Volunteer',
    name: 'Dzina',
    phone: 'Foni',
    email: 'Email',
    skills: 'Luso',
    availability: 'Availability',
    register: 'Lembani',
    cancel: 'Lekani',
    assignTask: 'Assign Task',
    taskTitle: 'Task',
    taskDescription: 'Tsandulidwe',
    dueDate: 'Due Date',
    assign: 'Assign',
    volunteers: 'Ma-Volunteers',
    tasks: 'Ma-Tasks',
    status: 'Status',
    pending: 'Pending',
    inProgress: 'In Progress',
    completed: 'Completed',
    hoursLogged: 'Maola',
    noVolunteers: 'Palibe volunteers'
  }
};

export function VolunteerManagement({ language }: VolunteerManagementProps) {
  const { accessToken } = useAuth();
  const [volunteers, setVolunteers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [taskDialogOpen, setTaskDialogOpen] = useState(false);
  const [selectedVolunteer, setSelectedVolunteer] = useState<any>(null);
  
  const [newVolunteer, setNewVolunteer] = useState({
    name: '',
    phone: '',
    email: '',
    skills: '',
    availability: ''
  });
  
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    dueDate: ''
  });

  const t = translations[language as keyof typeof translations] || translations.en;

  useEffect(() => {
    if (accessToken) {
      fetchVolunteers();
    }
  }, [accessToken]);

  const fetchVolunteers = async () => {
    if (!accessToken) return;

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/volunteers`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setVolunteers(data.volunteers);
      }
    } catch (error) {
      console.error('Error fetching volunteers:', error);
    }
  };

  const handleRegisterVolunteer = async () => {
    if (!accessToken || !newVolunteer.name) return;

    setLoading(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/volunteers`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(newVolunteer)
      });

      if (response.ok) {
        setDialogOpen(false);
        setNewVolunteer({ name: '', phone: '', email: '', skills: '', availability: '' });
        fetchVolunteers();
      }
    } catch (error) {
      console.error('Error registering volunteer:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAssignTask = async () => {
    if (!accessToken || !selectedVolunteer || !newTask.title) return;

    setLoading(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/volunteers/${selectedVolunteer.id}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(newTask)
      });

      if (response.ok) {
        setTaskDialogOpen(false);
        setNewTask({ title: '', description: '', dueDate: '' });
        fetchVolunteers();
      }
    } catch (error) {
      console.error('Error assigning task:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'inProgress': return <Clock className="h-4 w-4 text-yellow-600" />;
      default: return <XCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  if (!accessToken) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-gray-500">
          Please log in to access volunteer management
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>{t.title}</CardTitle>
            <CardDescription>{t.description}</CardDescription>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                {t.registerVolunteer}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t.registerVolunteer}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>{t.name}</Label>
                  <Input
                    value={newVolunteer.name}
                    onChange={(e) => setNewVolunteer({ ...newVolunteer, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.phone}</Label>
                  <Input
                    value={newVolunteer.phone}
                    onChange={(e) => setNewVolunteer({ ...newVolunteer, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.email}</Label>
                  <Input
                    type="email"
                    value={newVolunteer.email}
                    onChange={(e) => setNewVolunteer({ ...newVolunteer, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.skills}</Label>
                  <Input
                    value={newVolunteer.skills}
                    onChange={(e) => setNewVolunteer({ ...newVolunteer, skills: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.availability}</Label>
                  <Input
                    value={newVolunteer.availability}
                    onChange={(e) => setNewVolunteer({ ...newVolunteer, availability: e.target.value })}
                    placeholder="e.g., Weekends, Evenings"
                  />
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setDialogOpen(false)} className="flex-1">
                    {t.cancel}
                  </Button>
                  <Button onClick={handleRegisterVolunteer} disabled={loading || !newVolunteer.name} className="flex-1">
                    {loading ? '...' : t.register}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {volunteers.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <UserCheck className="h-12 w-12 mx-auto mb-4 opacity-30" />
            <p>{t.noVolunteers}</p>
          </div>
        ) : (
          <div className="space-y-6">
            {volunteers.map((volunteer) => (
              <Card key={volunteer.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="mb-1">{volunteer.name}</h4>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                        <span>{volunteer.phone}</span>
                        {volunteer.email && <span>{volunteer.email}</span>}
                      </div>
                      {volunteer.skills && (
                        <div className="mt-2">
                          <Badge variant="outline">{volunteer.skills}</Badge>
                        </div>
                      )}
                    </div>
                    <Dialog open={taskDialogOpen && selectedVolunteer?.id === volunteer.id} onOpenChange={(open) => {
                      setTaskDialogOpen(open);
                      if (open) setSelectedVolunteer(volunteer);
                    }}>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline">
                          {t.assignTask}
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>{t.assignTask}</DialogTitle>
                          <DialogDescription>Assign task to {volunteer.name}</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <Label>{t.taskTitle}</Label>
                            <Input
                              value={newTask.title}
                              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>{t.taskDescription}</Label>
                            <Textarea
                              value={newTask.description}
                              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                              rows={3}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>{t.dueDate}</Label>
                            <Input
                              type="date"
                              value={newTask.dueDate}
                              onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                            />
                          </div>
                          <div className="flex gap-3">
                            <Button variant="outline" onClick={() => setTaskDialogOpen(false)} className="flex-1">
                              {t.cancel}
                            </Button>
                            <Button onClick={handleAssignTask} disabled={loading || !newTask.title} className="flex-1">
                              {loading ? '...' : t.assign}
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {/* Tasks */}
                  {volunteer.tasks && volunteer.tasks.length > 0 && (
                    <div className="mt-4 border-t pt-4">
                      <h5 className="text-sm mb-3">{t.tasks}</h5>
                      <div className="space-y-2">
                        {volunteer.tasks.map((task: any) => (
                          <div key={task.id} className="flex items-center gap-3 p-2 bg-gray-50 rounded">
                            {getStatusIcon(task.status)}
                            <div className="flex-1">
                              <div className="text-sm">{task.title}</div>
                              {task.dueDate && (
                                <div className="text-xs text-gray-500">
                                  Due: {new Date(task.dueDate).toLocaleDateString()}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
