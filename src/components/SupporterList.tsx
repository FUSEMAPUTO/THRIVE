import React, { useEffect, useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Search, Filter, Mail, Phone, MapPin, Award } from 'lucide-react';
import { projectId } from '../utils/supabase/info';
import { useAuth } from './AuthProvider';

interface SupporterListProps {
  language: string;
}

interface Supporter {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  region: string;
  district: string;
  constituency: string;
  occupation: string;
  engagementStage: string;
  leadScore: number;
  isVolunteer: boolean;
  createdAt: string;
}

const translations = {
  en: {
    title: 'Supporter Database',
    description: 'Manage and track all supporters',
    search: 'Search by name, email, or phone...',
    filterRegion: 'All Regions',
    filterStage: 'All Stages',
    name: 'Name',
    contact: 'Contact',
    location: 'Location',
    stage: 'Stage',
    leadScore: 'Score',
    volunteer: 'Volunteer',
    yes: 'Yes',
    no: 'No',
    awareness: 'Awareness',
    interest: 'Interest',
    support: 'Support',
    committed: 'Committed',
    noResults: 'No supporters found'
  },
  bem: {
    title: 'Database ya Balanda',
    description: 'Manage na track balanda bonse',
    search: 'Fwaya ishina, email, or phone...',
    filterRegion: 'Ma-Region Onse',
    filterStage: 'Ma-Stage Onse',
    name: 'Ishina',
    contact: 'Contact',
    location: 'Ubushiku',
    stage: 'Stage',
    leadScore: 'Score',
    volunteer: 'Volunteer',
    yes: 'Ee',
    no: 'Awe',
    awareness: 'Ukwishiba',
    interest: 'Interest',
    support: 'Balanda',
    committed: 'Baipaye',
    noResults: 'Takuli balanda'
  },
  nya: {
    title: 'Database ya Othandiza',
    description: 'Manage ndi track othandiza onse',
    search: 'Fufuzani dzina, email, kapena foni...',
    filterRegion: 'Ma-Region Onse',
    filterStage: 'Ma-Stage Onse',
    name: 'Dzina',
    contact: 'Contact',
    location: 'Malo',
    stage: 'Stage',
    leadScore: 'Score',
    volunteer: 'Volunteer',
    yes: 'Inde',
    no: 'Ayi',
    awareness: 'Kudziwa',
    interest: 'Chidwi',
    support: 'Othandiza',
    committed: 'Odzipereka',
    noResults: 'Palibe othandiza'
  }
};

export function SupporterList({ language }: SupporterListProps) {
  const { accessToken } = useAuth();
  const [supporters, setSupporters] = useState<Supporter[]>([]);
  const [filteredSupporters, setFilteredSupporters] = useState<Supporter[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [regionFilter, setRegionFilter] = useState('all');
  const [stageFilter, setStageFilter] = useState('all');

  const t = translations[language as keyof typeof translations] || translations.en;

  useEffect(() => {
    fetchSupporters();
  }, [accessToken]);

  useEffect(() => {
    filterSupporters();
  }, [supporters, searchTerm, regionFilter, stageFilter]);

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
    } finally {
      setLoading(false);
    }
  };

  const filterSupporters = () => {
    let filtered = supporters;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(s =>
        s.firstName.toLowerCase().includes(term) ||
        s.lastName.toLowerCase().includes(term) ||
        s.email.toLowerCase().includes(term) ||
        s.phone.includes(term)
      );
    }

    if (regionFilter !== 'all') {
      filtered = filtered.filter(s => s.region === regionFilter);
    }

    if (stageFilter !== 'all') {
      filtered = filtered.filter(s => s.engagementStage === stageFilter);
    }

    setFilteredSupporters(filtered);
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'awareness': return 'bg-blue-100 text-blue-800';
      case 'interest': return 'bg-green-100 text-green-800';
      case 'support': return 'bg-yellow-100 text-yellow-800';
      case 'committed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const uniqueRegions = Array.from(new Set(supporters.map(s => s.region))).filter(Boolean);

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading supporters...</div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder={t.search}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={regionFilter} onValueChange={setRegionFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.filterRegion}</SelectItem>
                {uniqueRegions.map(region => (
                  <SelectItem key={region} value={region}>{region}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={stageFilter} onValueChange={setStageFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.filterStage}</SelectItem>
                <SelectItem value="awareness">{t.awareness}</SelectItem>
                <SelectItem value="interest">{t.interest}</SelectItem>
                <SelectItem value="support">{t.support}</SelectItem>
                <SelectItem value="committed">{t.committed}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Results count */}
          <div className="text-sm text-gray-600">
            {filteredSupporters.length} supporters
          </div>

          {/* Table */}
          <div className="border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.name}</TableHead>
                    <TableHead>{t.contact}</TableHead>
                    <TableHead>{t.location}</TableHead>
                    <TableHead>{t.stage}</TableHead>
                    <TableHead>{t.leadScore}</TableHead>
                    <TableHead>{t.volunteer}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSupporters.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                        {t.noResults}
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredSupporters.map(supporter => (
                      <TableRow key={supporter.id}>
                        <TableCell>
                          <div>
                            <div>{supporter.firstName} {supporter.lastName}</div>
                            {supporter.occupation && (
                              <div className="text-xs text-gray-500">{supporter.occupation}</div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-sm">
                              <Mail className="h-3 w-3" />
                              <span className="text-xs">{supporter.email}</span>
                            </div>
                            <div className="flex items-center gap-1 text-sm">
                              <Phone className="h-3 w-3" />
                              <span className="text-xs">{supporter.phone}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-start gap-1">
                            <MapPin className="h-3 w-3 mt-1" />
                            <div className="text-sm">
                              <div>{supporter.region}</div>
                              {supporter.district && (
                                <div className="text-xs text-gray-500">{supporter.district}</div>
                              )}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStageColor(supporter.engagementStage)}>
                            {t[supporter.engagementStage as keyof typeof t] || supporter.engagementStage}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className={`flex items-center gap-1 ${getScoreColor(supporter.leadScore)}`}>
                            <Award className="h-4 w-4" />
                            <span>{supporter.leadScore}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={supporter.isVolunteer ? 'default' : 'outline'}>
                            {supporter.isVolunteer ? t.yes : t.no}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
