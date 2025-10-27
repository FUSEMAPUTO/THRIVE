import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { FileVideo, FileImage, FileText, Upload, Trash2, Eye } from 'lucide-react';
import { projectId } from '../utils/supabase/info';
import { useAuth } from './AuthProvider';

interface ContentHubProps {
  language: string;
}

const translations = {
  en: {
    title: 'Content Hub',
    description: 'Manage campaign media and materials',
    uploadContent: 'Upload Content',
    contentTitle: 'Title',
    contentDescription: 'Description',
    contentType: 'Type',
    contentURL: 'Content URL',
    campaign: 'Campaign/Topic',
    upload: 'Upload',
    cancel: 'Cancel',
    delete: 'Delete',
    view: 'View',
    video: 'Video',
    image: 'Image',
    document: 'Document',
    audio: 'Audio',
    noContent: 'No content uploaded yet',
    filterByType: 'Filter by Type',
    allTypes: 'All Types'
  },
  bem: {
    title: 'Content Hub',
    description: 'Manage campaign media',
    uploadContent: 'Upload Content',
    contentTitle: 'Title',
    contentDescription: 'Description',
    contentType: 'Type',
    contentURL: 'URL',
    campaign: 'Campaign',
    upload: 'Upload',
    cancel: 'Leka',
    delete: 'Cimuna',
    view: 'Lolesha',
    video: 'Video',
    image: 'Icifwani',
    document: 'Document',
    audio: 'Audio',
    noContent: 'Takuli content',
    filterByType: 'Filter',
    allTypes: 'Fyonse'
  },
  nya: {
    title: 'Content Hub',
    description: 'Manage campaign media',
    uploadContent: 'Upload Content',
    contentTitle: 'Mutu',
    contentDescription: 'Tsandulidwe',
    contentType: 'Mtundu',
    contentURL: 'URL',
    campaign: 'Kampeni',
    upload: 'Upload',
    cancel: 'Lekani',
    delete: 'Chotsani',
    view: 'Onani',
    video: 'Video',
    image: 'Chithunzi',
    document: 'Chikalata',
    audio: 'Audio',
    noContent: 'Palibe content',
    filterByType: 'Filter',
    allTypes: 'Zonse'
  }
};

export function ContentHub({ language }: ContentHubProps) {
  const { accessToken } = useAuth();
  const [content, setContent] = useState<any[]>([]);
  const [filteredContent, setFilteredContent] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [typeFilter, setTypeFilter] = useState('all');
  
  const [newContent, setNewContent] = useState({
    title: '',
    description: '',
    type: 'image',
    url: '',
    campaign: ''
  });

  const t = translations[language as keyof typeof translations] || translations.en;

  useEffect(() => {
    fetchContent();
  }, []);

  useEffect(() => {
    if (typeFilter === 'all') {
      setFilteredContent(content);
    } else {
      setFilteredContent(content.filter(c => c.type === typeFilter));
    }
  }, [content, typeFilter]);

  const fetchContent = async () => {
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/content`, {
        headers: {
          'Authorization': `Bearer ${accessToken || ''}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setContent(data.content);
      }
    } catch (error) {
      console.error('Error fetching content:', error);
    }
  };

  const handleUpload = async () => {
    if (!accessToken || !newContent.title || !newContent.url) return;

    setLoading(true);
    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/content`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`
        },
        body: JSON.stringify(newContent)
      });

      if (response.ok) {
        setDialogOpen(false);
        setNewContent({ title: '', description: '', type: 'image', url: '', campaign: '' });
        fetchContent();
      }
    } catch (error) {
      console.error('Error uploading content:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!accessToken || !confirm('Delete this content?')) return;

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/content/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      });

      if (response.ok) {
        fetchContent();
      }
    } catch (error) {
      console.error('Error deleting content:', error);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <FileVideo className="h-5 w-5" />;
      case 'image': return <FileImage className="h-5 w-5" />;
      case 'audio': return <FileText className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      video: 'bg-purple-100 text-purple-800',
      image: 'bg-blue-100 text-blue-800',
      document: 'bg-green-100 text-green-800',
      audio: 'bg-orange-100 text-orange-800'
    };
    return colors[type] || colors.document;
  };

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
                  <Upload className="h-4 w-4 mr-2" />
                  {t.uploadContent}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t.uploadContent}</DialogTitle>
                  <DialogDescription>Add new media content to the library</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>{t.contentTitle}</Label>
                    <Input
                      value={newContent.title}
                      onChange={(e) => setNewContent({ ...newContent, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t.contentDescription}</Label>
                    <Textarea
                      value={newContent.description}
                      onChange={(e) => setNewContent({ ...newContent, description: e.target.value })}
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t.contentType}</Label>
                    <Select value={newContent.type} onValueChange={(value) => setNewContent({ ...newContent, type: value })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="image">{t.image}</SelectItem>
                        <SelectItem value="video">{t.video}</SelectItem>
                        <SelectItem value="document">{t.document}</SelectItem>
                        <SelectItem value="audio">{t.audio}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>{t.contentURL}</Label>
                    <Input
                      value={newContent.url}
                      onChange={(e) => setNewContent({ ...newContent, url: e.target.value })}
                      placeholder="https://..."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t.campaign}</Label>
                    <Input
                      value={newContent.campaign}
                      onChange={(e) => setNewContent({ ...newContent, campaign: e.target.value })}
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={() => setDialogOpen(false)} className="flex-1">
                      {t.cancel}
                    </Button>
                    <Button onClick={handleUpload} disabled={loading || !newContent.title || !newContent.url} className="flex-1">
                      {loading ? '...' : t.upload}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Filter */}
          <div className="flex justify-end">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.allTypes}</SelectItem>
                <SelectItem value="image">{t.image}</SelectItem>
                <SelectItem value="video">{t.video}</SelectItem>
                <SelectItem value="document">{t.document}</SelectItem>
                <SelectItem value="audio">{t.audio}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Content Grid */}
          {filteredContent.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p>{t.noContent}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredContent.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <Badge className={getTypeColor(item.type)}>
                        <span className="flex items-center gap-1">
                          {getTypeIcon(item.type)}
                          <span>{item.type}</span>
                        </span>
                      </Badge>
                      {accessToken && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(item.id)}
                          className="h-8 w-8 p-0"
                        >
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      )}
                    </div>
                    <h4 className="mb-2">{item.title}</h4>
                    {item.description && (
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                    )}
                    {item.campaign && (
                      <Badge variant="outline" className="mb-3">{item.campaign}</Badge>
                    )}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => window.open(item.url, '_blank')}
                        className="flex-1"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        {t.view}
                      </Button>
                    </div>
                    <div className="text-xs text-gray-500 mt-3">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
