import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Checkbox } from './ui/checkbox';
import { UserPlus, MapPin, Briefcase, Target, CheckCircle } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface SupporterFormProps {
  language: string;
  onSuccess?: () => void;
}

const translations = {
  en: {
    title: 'Join the Movement',
    step1: 'Personal Information',
    step2: 'Location & Background',
    step3: 'Engagement & Interests',
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email',
    phone: 'Phone Number',
    region: 'Region',
    district: 'District',
    constituency: 'Constituency',
    household: 'Household Size',
    occupation: 'Occupation',
    engagementStage: 'How familiar are you with our campaign?',
    awareness: 'Just learning about it',
    interest: 'Interested to learn more',
    support: 'I support the cause',
    committed: 'Ready to take action',
    volunteer: 'I want to volunteer',
    next: 'Next',
    back: 'Back',
    submit: 'Submit',
    success: 'Thank you for joining!',
    successMessage: 'Your information has been recorded. We will be in touch soon.',
    close: 'Close'
  },
  bem: {
    title: 'Injileni mu Movement',
    step1: 'Ifyakubelenganya',
    step2: 'Ubushiku & Background',
    step3: 'Engagement & Interests',
    firstName: 'Ishina lya Kuntanshi',
    lastName: 'Ishina lya Bafyala',
    email: 'Email',
    phone: 'Nambala ya Phone',
    region: 'Region',
    district: 'District',
    constituency: 'Constituency',
    household: 'Ubukalamba bwa Ng\'anda',
    occupation: 'Incito',
    engagementStage: 'Mwishiba shani kampeni yesu?',
    awareness: 'Ndeleesula fye',
    interest: 'Ndefwaya ukwishiba',
    support: 'Ndalitemenwa',
    committed: 'Ndalifuluka ukucita',
    volunteer: 'Ndefwaya ukuba volunteer',
    next: 'Ukwingila',
    back: 'Ukubwelela',
    submit: 'Tuma',
    success: 'Twatotela!',
    successMessage: 'Twalembele. Tukamwipushapo.',
    close: 'Pima'
  },
  nya: {
    title: 'Lowani m\'gulu la Movement',
    step1: 'Zambiri za Inu',
    step2: 'Malo & Mbiri',
    step3: 'Engagement & Zokonda',
    firstName: 'Dzina Loyamba',
    lastName: 'Dzina la Banja',
    email: 'Email',
    phone: 'Nambala ya Foni',
    region: 'Region',
    district: 'District',
    constituency: 'Constituency',
    household: 'Kukula kwa Banja',
    occupation: 'Ntchito',
    engagementStage: 'Mukudziwa bwanji kampeni yathu?',
    awareness: 'Ndikungophunzira',
    interest: 'Ndikufuna kudziwa zambiri',
    support: 'Ndimathandiza',
    committed: 'Ndili okonzeka kuchitapo kanthu',
    volunteer: 'Ndikufuna kukhala volunteer',
    next: 'Pita',
    back: 'Bwerera',
    submit: 'Tumiza',
    success: 'Zikomo kwambiri!',
    successMessage: 'Tinalemba zambiri zanu. Tizakumwai posachedwa.',
    close: 'Tseka'
  }
};

const regions = [
  'Lusaka', 'Copperbelt', 'Central', 'Eastern', 'Luapula', 
  'Muchinga', 'Northern', 'North-Western', 'Southern', 'Western'
];

export function SupporterForm({ language, onSuccess }: SupporterFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    region: '',
    district: '',
    constituency: '',
    householdSize: '',
    occupation: '',
    engagementStage: 'awareness',
    isVolunteer: false
  });

  const t = translations[language as keyof typeof translations] || translations.en;
  const progress = (step / 3) * 100;

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-55f7612f/supporters`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          ...formData,
          householdSize: parseInt(formData.householdSize) || 1,
          source: 'web_form',
          language
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit');
      }

      setSubmitted(true);
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to submit form. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100 p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-16 w-16 text-green-600" />
            </div>
            <CardTitle>{t.success}</CardTitle>
            <CardDescription>{t.successMessage}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setSubmitted(false)} className="w-full">
              {t.close}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>{t.title}</CardTitle>
          <CardDescription>
            {step === 1 && t.step1}
            {step === 2 && t.step2}
            {step === 3 && t.step3}
          </CardDescription>
          <Progress value={progress} className="mt-2" />
        </CardHeader>
        <CardContent>
          {step === 1 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <UserPlus className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">{t.step1}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{t.firstName}</Label>
                  <Input
                    value={formData.firstName}
                    onChange={(e) => updateField('firstName', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.lastName}</Label>
                  <Input
                    value={formData.lastName}
                    onChange={(e) => updateField('lastName', e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>{t.email}</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>{t.phone}</Label>
                <Input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+260"
                  required
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">{t.step2}</span>
              </div>
              <div className="space-y-2">
                <Label>{t.region}</Label>
                <Select value={formData.region} onValueChange={(value) => updateField('region', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select region" />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map(region => (
                      <SelectItem key={region} value={region}>{region}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t.district}</Label>
                <Input
                  value={formData.district}
                  onChange={(e) => updateField('district', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>{t.constituency}</Label>
                <Input
                  value={formData.constituency}
                  onChange={(e) => updateField('constituency', e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{t.household}</Label>
                  <Input
                    type="number"
                    min="1"
                    value={formData.householdSize}
                    onChange={(e) => updateField('householdSize', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.occupation}</Label>
                  <Input
                    value={formData.occupation}
                    onChange={(e) => updateField('occupation', e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Target className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">{t.step3}</span>
              </div>
              <div className="space-y-2">
                <Label>{t.engagementStage}</Label>
                <Select value={formData.engagementStage} onValueChange={(value) => updateField('engagementStage', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="awareness">{t.awareness}</SelectItem>
                    <SelectItem value="interest">{t.interest}</SelectItem>
                    <SelectItem value="support">{t.support}</SelectItem>
                    <SelectItem value="committed">{t.committed}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2 pt-4">
                <Checkbox
                  id="volunteer"
                  checked={formData.isVolunteer}
                  onCheckedChange={(checked) => updateField('isVolunteer', checked)}
                />
                <label htmlFor="volunteer" className="text-sm cursor-pointer">
                  {t.volunteer}
                </label>
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                {t.back}
              </Button>
            )}
            {step < 3 ? (
              <Button onClick={() => setStep(step + 1)} className="flex-1">
                {t.next}
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={loading} className="flex-1">
                {loading ? '...' : t.submit}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
