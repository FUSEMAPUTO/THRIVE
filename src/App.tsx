import React, { useState } from 'react';
import { AuthProvider, useAuth } from './components/AuthProvider';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { EnhancedSupporterForm } from './components/EnhancedSupporterForm';
import { SupporterList } from './components/SupporterList';
import { IssuesRanking } from './components/IssuesRanking';
import { CommunicationHub } from './components/CommunicationHub';
import { EngagementTracker } from './components/EngagementTracker';
import { ContentHub } from './components/ContentHub';
import { EventManagement } from './components/EventManagement';
import { VolunteerManagement } from './components/VolunteerManagement';
import { AdminPanel } from './components/AdminPanel';
import { FunnelVisualizer } from './components/FunnelVisualizer';
import { LandingPage } from './components/LandingPage';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  AlertCircle, 
  UserPlus,
  LogOut,
  Globe,
  TrendingUp,
  FileText,
  Calendar,
  Settings,
  BarChart3,
  UserCheck,
  Shield
} from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';

function AppContent() {
  const { user, accessToken, loading, signOut } = useAuth();
  const [language, setLanguage] = useState('en');
  const [view, setView] = useState<'landing' | 'dashboard' | 'form'>('landing');

  const languageNames = {
    en: 'English',
    bem: 'Bemba',
    nya: 'Nyanja'
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  // Landing page - first thing users see
  if (view === 'landing' && !user) {
    return (
      <div>
        <div className="absolute top-4 right-4 z-10">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-[140px] bg-white">
              <Globe className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">{languageNames.en}</SelectItem>
              <SelectItem value="bem">{languageNames.bem}</SelectItem>
              <SelectItem value="nya">{languageNames.nya}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <LandingPage 
          language={language}
          onSelectSupporter={() => setView('form')}
          onSelectAdmin={() => setView('dashboard')}
        />
      </div>
    );
  }

  // Public supporter registration form
  if (view === 'form') {
    return (
      <div>
        <div className="bg-white border-b sticky top-0 z-10">
          <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            <h1 className="tracking-tight">Campaign Platform</h1>
            <div className="flex items-center gap-4">
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-[140px]">
                  <Globe className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">{languageNames.en}</SelectItem>
                  <SelectItem value="bem">{languageNames.bem}</SelectItem>
                  <SelectItem value="nya">{languageNames.nya}</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={() => setView(user ? 'dashboard' : 'landing')}>
                {user ? 'Dashboard' : 'Back'}
              </Button>
            </div>
          </div>
        </div>
        <EnhancedSupporterForm language={language} />
      </div>
    );
  }

  // Login page if not authenticated (only shown when user clicks Admin Login)
  if (!user || !accessToken) {
    return (
      <div>
        <div className="absolute top-4 left-4 z-10">
          <Button variant="outline" onClick={() => setView('landing')}>
            ← Back to Home
          </Button>
        </div>
        <div className="absolute top-4 right-4 z-10 flex items-center gap-4">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-[140px] bg-white">
              <Globe className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">{languageNames.en}</SelectItem>
              <SelectItem value="bem">{languageNames.bem}</SelectItem>
              <SelectItem value="nya">{languageNames.nya}</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => setView('form')}>
            <UserPlus className="h-4 w-4 mr-2" />
            Join Us
          </Button>
        </div>
        <Login language={language} />
      </div>
    );
  }

  // Main dashboard for authenticated users
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="tracking-tight">Campaign Organizing Platform</h1>
              <p className="text-sm text-gray-600">Welcome, {user.name}</p>
            </div>
            <div className="flex items-center gap-4">
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-[140px]">
                  <Globe className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">{languageNames.en}</SelectItem>
                  <SelectItem value="bem">{languageNames.bem}</SelectItem>
                  <SelectItem value="nya">{languageNames.nya}</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" onClick={() => setView('form')}>
                <UserPlus className="h-4 w-4 mr-2" />
                Register Supporter
              </Button>
              <Button variant="outline" onClick={() => {
                signOut();
                setView('landing');
              }}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <div className="overflow-x-auto">
            <TabsList className="inline-flex w-auto min-w-full">
              <TabsTrigger value="dashboard">
                <LayoutDashboard className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Dashboard</span>
              </TabsTrigger>
              <TabsTrigger value="supporters">
                <Users className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Supporters</span>
              </TabsTrigger>
              <TabsTrigger value="engagement">
                <TrendingUp className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Engagement</span>
              </TabsTrigger>
              <TabsTrigger value="issues">
                <AlertCircle className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Issues</span>
              </TabsTrigger>
              <TabsTrigger value="communications">
                <MessageSquare className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Comms</span>
              </TabsTrigger>
              <TabsTrigger value="content">
                <FileText className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Content</span>
              </TabsTrigger>
              <TabsTrigger value="events">
                <Calendar className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Events</span>
              </TabsTrigger>
              <TabsTrigger value="volunteers">
                <UserCheck className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Volunteers</span>
              </TabsTrigger>
              <TabsTrigger value="analytics">
                <BarChart3 className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Analytics</span>
              </TabsTrigger>
              <TabsTrigger value="admin">
                <Shield className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Admin</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="dashboard">
            <Dashboard language={language} />
          </TabsContent>

          <TabsContent value="supporters">
            <SupporterList language={language} />
          </TabsContent>

          <TabsContent value="engagement">
            <EngagementTracker language={language} />
          </TabsContent>

          <TabsContent value="issues">
            <IssuesRanking language={language} />
          </TabsContent>

          <TabsContent value="communications">
            <CommunicationHub language={language} />
          </TabsContent>

          <TabsContent value="content">
            <ContentHub language={language} />
          </TabsContent>

          <TabsContent value="events">
            <EventManagement language={language} />
          </TabsContent>

          <TabsContent value="volunteers">
            <VolunteerManagement language={language} />
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid gap-6">
              <Dashboard language={language} />
              <FunnelVisualizer language={language} />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <IssuesRanking language={language} />
                <EventManagement language={language} />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="admin">
            <AdminPanel language={language} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <div className="border-t bg-white mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm text-gray-600">
            <div>
              <h3 className="mb-2">Platform</h3>
              <p>Comprehensive digital organizing for grassroots campaigns</p>
            </div>
            <div>
              <h3 className="mb-2">Features</h3>
              <ul className="space-y-1">
                <li>• Voter/Supporter Database</li>
                <li>• Lead Scoring & Tracking</li>
                <li>• Engagement Funnel</li>
                <li>• Analytics & Reporting</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-2">Tools</h3>
              <ul className="space-y-1">
                <li>• WhatsApp Broadcasting</li>
                <li>• Event Management</li>
                <li>• Content Library</li>
                <li>• Community Issues Tracker</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-2">Languages</h3>
              <p>English • Bemba • Nyanja</p>
              <p className="mt-2 text-xs">Culturally aligned for Zambian regions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
