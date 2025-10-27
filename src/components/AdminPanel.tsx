import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Shield, Users, Activity, Settings as SettingsIcon } from 'lucide-react';
import { projectId } from '../utils/supabase/info';
import { useAuth } from './AuthProvider';

interface AdminPanelProps {
  language: string;
}

const translations = {
  en: {
    title: 'Admin Panel',
    description: 'System administration and settings',
    userManagement: 'User Management',
    activityLogs: 'Activity Logs',
    platformSettings: 'Platform Settings',
    users: 'Users',
    role: 'Role',
    status: 'Status',
    actions: 'Actions',
    admin: 'Admin',
    viewer: 'Viewer',
    active: 'Active',
    inactive: 'Inactive',
    noUsers: 'No users found',
    noLogs: 'No activity logs',
    action: 'Action',
    timestamp: 'Timestamp',
    details: 'Details',
    settings: 'Settings',
    defaultLanguage: 'Default Language',
    leadScoreThreshold: 'Lead Score Threshold',
    autoReportSchedule: 'Auto Report Schedule',
    daily: 'Daily',
    weekly: 'Weekly',
    monthly: 'Monthly',
    saveSettings: 'Save Settings',
    settingsSaved: 'Settings saved successfully!'
  },
  bem: {
    title: 'Admin Panel',
    description: 'System administration',
    userManagement: 'User Management',
    activityLogs: 'Activity Logs',
    platformSettings: 'Settings',
    users: 'Ba-Users',
    role: 'Role',
    status: 'Status',
    actions: 'Actions',
    admin: 'Admin',
    viewer: 'Viewer',
    active: 'Active',
    inactive: 'Inactive',
    noUsers: 'Takuli users',
    noLogs: 'Takuli logs',
    action: 'Action',
    timestamp: 'Timestamp',
    details: 'Details',
    settings: 'Settings',
    defaultLanguage: 'Default Language',
    leadScoreThreshold: 'Lead Score Threshold',
    autoReportSchedule: 'Auto Report Schedule',
    daily: 'Daily',
    weekly: 'Weekly',
    monthly: 'Monthly',
    saveSettings: 'Save',
    settingsSaved: 'Settings yasaved!'
  },
  nya: {
    title: 'Admin Panel',
    description: 'System administration',
    userManagement: 'User Management',
    activityLogs: 'Activity Logs',
    platformSettings: 'Settings',
    users: 'Ogwiritsa',
    role: 'Role',
    status: 'Status',
    actions: 'Actions',
    admin: 'Admin',
    viewer: 'Viewer',
    active: 'Active',
    inactive: 'Inactive',
    noUsers: 'Palibe users',
    noLogs: 'Palibe logs',
    action: 'Action',
    timestamp: 'Timestamp',
    details: 'Details',
    settings: 'Settings',
    defaultLanguage: 'Default Language',
    leadScoreThreshold: 'Lead Score Threshold',
    autoReportSchedule: 'Auto Report Schedule',
    daily: 'Tsiku lililonse',
    weekly: 'Sabata iliyonse',
    monthly: 'Mwezi uliyonse',
    saveSettings: 'Sungani',
    settingsSaved: 'Settings zasungidwa!'
  }
};

export function AdminPanel({ language }: AdminPanelProps) {
  const { accessToken } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>({
    defaultLanguage: 'en',
    leadScoreThreshold: 50,
    autoReportSchedule: 'daily',
    enabledFeatures: []
  });
  const [loading, setLoading] = useState(false);

  const t = translations[language as keyof typeof translations] || translations.en;

  useEffect(() => {
    if (accessToken) {
      fetchUsers();
      fetchLogs();
      fetchSettings();
    }
  }, [accessToken]);

  const fetchUsers = async () => {
    if (!accessToken) return;

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/users`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setUsers(data.users);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchLogs = async () => {
    if (!accessToken) return;

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/activity-logs`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setLogs(data.logs);
      }
    } catch (error) {
      console.error('Error fetching logs:', error);
    }
  };

  const fetchSettings = async () => {
    if (!accessToken) return;

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/settings`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setSettings(data.settings);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const handleUpdateUser = async (userId: string, updates: any) => {
    if (!accessToken) return;

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(updates)
      });

      if (response.ok) {
        fetchUsers();
      }
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const handleSaveSettings = async () => {
    if (!accessToken) return;

    setLoading(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(settings)
      });

      if (response.ok) {
        alert(t.settingsSaved);
      }
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!accessToken) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-gray-500">
          Please log in to access admin panel
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Shield className="h-6 w-6 text-blue-600" />
          <div>
            <CardTitle>{t.title}</CardTitle>
            <CardDescription>{t.description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="users">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="users">
              <Users className="h-4 w-4 mr-2" />
              {t.userManagement}
            </TabsTrigger>
            <TabsTrigger value="logs">
              <Activity className="h-4 w-4 mr-2" />
              {t.activityLogs}
            </TabsTrigger>
            <TabsTrigger value="settings">
              <SettingsIcon className="h-4 w-4 mr-2" />
              {t.platformSettings}
            </TabsTrigger>
          </TabsList>

          {/* User Management */}
          <TabsContent value="users">
            <div className="border rounded-lg overflow-hidden mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>{t.role}</TableHead>
                    <TableHead>{t.status}</TableHead>
                    <TableHead>{t.actions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                        {t.noUsers}
                      </TableCell>
                    </TableRow>
                  ) : (
                    users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Select
                            value={user.role}
                            onValueChange={(role) => handleUpdateUser(user.id, { role })}
                          >
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="admin">{t.admin}</SelectItem>
                              <SelectItem value="viewer">{t.viewer}</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Badge variant={user.active ? 'default' : 'outline'}>
                            {user.active ? t.active : t.inactive}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleUpdateUser(user.id, { active: !user.active })}
                          >
                            {user.active ? 'Deactivate' : 'Activate'}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Activity Logs */}
          <TabsContent value="logs">
            <div className="border rounded-lg overflow-hidden mt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.timestamp}</TableHead>
                    <TableHead>{t.action}</TableHead>
                    <TableHead>{t.details}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={3} className="text-center py-8 text-gray-500">
                        {t.noLogs}
                      </TableCell>
                    </TableRow>
                  ) : (
                    logs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="text-sm">
                          {new Date(log.timestamp).toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{log.action}</Badge>
                        </TableCell>
                        <TableCell className="text-sm text-gray-600">
                          {JSON.stringify(log.details)}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          {/* Platform Settings */}
          <TabsContent value="settings">
            <div className="space-y-6 mt-4">
              <div className="space-y-2">
                <Label>{t.defaultLanguage}</Label>
                <Select
                  value={settings.defaultLanguage}
                  onValueChange={(value) => setSettings({ ...settings, defaultLanguage: value })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="bem">Bemba</SelectItem>
                    <SelectItem value="nya">Nyanja</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>{t.leadScoreThreshold}</Label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={settings.leadScoreThreshold}
                  onChange={(e) => setSettings({ ...settings, leadScoreThreshold: parseInt(e.target.value) })}
                />
                <p className="text-xs text-gray-500">
                  Minimum score to mark as high-priority supporter (0-100)
                </p>
              </div>

              <div className="space-y-2">
                <Label>{t.autoReportSchedule}</Label>
                <Select
                  value={settings.autoReportSchedule}
                  onValueChange={(value) => setSettings({ ...settings, autoReportSchedule: value })}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">{t.daily}</SelectItem>
                    <SelectItem value="weekly">{t.weekly}</SelectItem>
                    <SelectItem value="monthly">{t.monthly}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button onClick={handleSaveSettings} disabled={loading}>
                {loading ? '...' : t.saveSettings}
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
