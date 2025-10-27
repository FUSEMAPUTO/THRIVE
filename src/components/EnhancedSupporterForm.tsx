import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Checkbox } from './ui/checkbox';
import { Textarea } from './ui/textarea';
import { Slider } from './ui/slider';
import { UserPlus, MapPin, Briefcase, Target, Heart, CheckCircle } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface EnhancedSupporterFormProps {
  language: string;
  onSuccess?: () => void;
}

const translations = {
  en: {
    title: 'Voter Registration',
    step1: 'Personal Information',
    step2: 'Demographics & Background',
    step3: 'Location & Contact',
    step4: 'Political & Civic Engagement',
    firstName: 'First Name',
    lastName: 'Last Name',
    age: 'Age',
    gender: 'Gender',
    male: 'Male',
    female: 'Female',
    other: 'Other',
    preferNotToSay: 'Prefer not to say',
    householdSize: 'Household Size',
    occupation: 'Occupation',
    education: 'Education Level',
    educationLevels: {
      none: 'No formal education',
      primary: 'Primary',
      secondary: 'Secondary',
      tertiary: 'Tertiary/University',
      vocational: 'Vocational Training'
    },
    communityInvolvement: 'Community Involvement',
    involvementLevels: {
      low: 'Not very involved',
      medium: 'Somewhat involved',
      high: 'Very involved'
    },
    phone: 'Phone Number',
    email: 'Email (Optional)',
    region: 'Region',
    district: 'District',
    constituency: 'Constituency',
    address: 'Physical Address',
    preferredContact: 'Preferred Contact Method',
    whatsapp: 'WhatsApp',
    sms: 'SMS',
    call: 'Phone Call',
    votingInterest: 'Interest in Voting',
    votingInterestLevels: {
      not_interested: 'Not interested',
      somewhat_interested: 'Somewhat interested',
      interested: 'Interested',
      very_interested: 'Very interested'
    },
    keyIssues: 'What are your top concerns? (Select up to 3)',
    issues: {
      healthcare: 'Healthcare',
      education: 'Education',
      jobs: 'Jobs & Economy',
      infrastructure: 'Infrastructure',
      agriculture: 'Agriculture',
      water: 'Water & Sanitation',
      corruption: 'Corruption',
      security: 'Security'
    },
    peerInfluence: 'Do family/friends discuss politics with you?',
    influenceLevels: {
      never: 'Never',
      rarely: 'Rarely',
      sometimes: 'Sometimes',
      often: 'Often'
    },
    engagementStage: 'How would you describe your awareness of our campaign?',
    awareness: 'Just learning about it',
    interest: 'Interested to learn more',
    engaged: 'Engaged and following',
    support: 'I support the cause',
    committed: 'Ready to take action',
    volunteer: 'I want to volunteer',
    additionalNotes: 'Additional Notes',
    next: 'Next',
    back: 'Back',
    submit: 'Complete Registration',
    success: 'Registration Successful!',
    successMessage: 'Thank you for registering. Your information has been recorded and you have been assigned a supporter score.',
    close: 'Close',
    yourScore: 'Your Supporter Score'
  },
  bem: {
    title: 'Voter Registration',
    step1: 'Ifyakubelenganya',
    step2: 'Demographics & Background',
    step3: 'Ubushiku & Contact',
    step4: 'Political & Civic Engagement',
    firstName: 'Ishina lya Kuntanshi',
    lastName: 'Ishina lya Bafyala',
    age: 'Imyaka',
    gender: 'Gender',
    male: 'Umusha',
    female: 'Umukashana',
    other: 'Ifimbi',
    preferNotToSay: 'Takufwaya ukweba',
    householdSize: 'Ubukalamba bwa Ng\'anda',
    occupation: 'Incito',
    education: 'Education Level',
    educationLevels: {
      none: 'Takuli education',
      primary: 'Primary',
      secondary: 'Secondary',
      tertiary: 'Tertiary/University',
      vocational: 'Vocational Training'
    },
    communityInvolvement: 'Community Involvement',
    involvementLevels: {
      low: 'Takuli sana',
      medium: 'Pakalamba',
      high: 'Sana'
    },
    phone: 'Nambala ya Phone',
    email: 'Email',
    region: 'Region',
    district: 'District',
    constituency: 'Constituency',
    address: 'Address',
    preferredContact: 'Preferred Contact',
    whatsapp: 'WhatsApp',
    sms: 'SMS',
    call: 'Phone Call',
    votingInterest: 'Interest mu Voting',
    votingInterestLevels: {
      not_interested: 'Takufwaya',
      somewhat_interested: 'Pakalamba',
      interested: 'Ndefwaya',
      very_interested: 'Ndefwaya sana'
    },
    keyIssues: 'Ifikafika finene?',
    issues: {
      healthcare: 'Healthcare',
      education: 'Education',
      jobs: 'Incito',
      infrastructure: 'Infrastructure',
      agriculture: 'Ulimi',
      water: 'Amenshi',
      corruption: 'Corruption',
      security: 'Security'
    },
    peerInfluence: 'Bafyala bakweba ifi ya politics?',
    influenceLevels: {
      never: 'Awe',
      rarely: 'Pakalamba fye',
      sometimes: 'Nshita',
      often: 'Lyonse'
    },
    engagementStage: 'Mwishiba shani kampeni yesu?',
    awareness: 'Ndeleesula fye',
    interest: 'Ndefwaya ukwishiba',
    engaged: 'Ndelanda',
    support: 'Ndalitemenwa',
    committed: 'Ndalifuluka ukucita',
    volunteer: 'Ndefwaya ukuba volunteer',
    additionalNotes: 'Additional Notes',
    next: 'Ukwingila',
    back: 'Ukubwelela',
    submit: 'Tuma',
    success: 'Twatotela!',
    successMessage: 'Twatotela ukuba registered. Twalembele ifyenu.',
    close: 'Pima',
    yourScore: 'Score Yenu'
  },
  nya: {
    title: 'Voter Registration',
    step1: 'Zambiri za Inu',
    step2: 'Demographics & Mbiri',
    step3: 'Malo & Contact',
    step4: 'Political & Civic Engagement',
    firstName: 'Dzina Loyamba',
    lastName: 'Dzina la Banja',
    age: 'Zaka',
    gender: 'Gender',
    male: 'Mwamuna',
    female: 'Mkazi',
    other: 'Zina',
    preferNotToSay: 'Sindifuna kunena',
    householdSize: 'Kukula kwa Banja',
    occupation: 'Ntchito',
    education: 'Education Level',
    educationLevels: {
      none: 'Palibe education',
      primary: 'Primary',
      secondary: 'Secondary',
      tertiary: 'Tertiary/University',
      vocational: 'Vocational Training'
    },
    communityInvolvement: 'Community Involvement',
    involvementLevels: {
      low: 'Palibe kwambiri',
      medium: 'Pang\'ono',
      high: 'Kwambiri'
    },
    phone: 'Nambala ya Foni',
    email: 'Email',
    region: 'Region',
    district: 'District',
    constituency: 'Constituency',
    address: 'Address',
    preferredContact: 'Preferred Contact',
    whatsapp: 'WhatsApp',
    sms: 'SMS',
    call: 'Phone Call',
    votingInterest: 'Chidwi mu Voting',
    votingInterestLevels: {
      not_interested: 'Palibe chidwi',
      somewhat_interested: 'Pang\'ono',
      interested: 'Ndili ndi chidwi',
      very_interested: 'Ndili ndi chidwi kwambiri'
    },
    keyIssues: 'Mavuto akulu?',
    issues: {
      healthcare: 'Chipatala',
      education: 'Maphunziro',
      jobs: 'Ntchito',
      infrastructure: 'Infrastructure',
      agriculture: 'Ulimi',
      water: 'Madzi',
      corruption: 'Corruption',
      security: 'Security'
    },
    peerInfluence: 'Banja limakamba nanu za politics?',
    influenceLevels: {
      never: 'Ayi',
      rarely: 'Nthawi zina',
      sometimes: 'Nthawi zambiri',
      often: 'Nthawi zonse'
    },
    engagementStage: 'Mukudziwa bwanji kampeni yathu?',
    awareness: 'Ndikungophunzira',
    interest: 'Ndikufuna kudziwa',
    engaged: 'Ndikutsatira',
    support: 'Ndimathandiza',
    committed: 'Ndili okonzeka kuchitapo',
    volunteer: 'Ndikufuna kukhala volunteer',
    additionalNotes: 'Zowonjezera',
    next: 'Pita',
    back: 'Bwerera',
    submit: 'Maliza Registration',
    success: 'Zikomo kwambiri!',
    successMessage: 'Zikomo kwa kulembetsa. Tinalemba zambiri zanu.',
    close: 'Tseka',
    yourScore: 'Score Yanu'
  }
};

const regions = [
  'Lusaka', 'Copperbelt', 'Central', 'Eastern', 'Luapula', 
  'Muchinga', 'Northern', 'North-Western', 'Southern', 'Western'
];

export function EnhancedSupporterForm({ language, onSuccess }: EnhancedSupporterFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [supporterScore, setSupporterScore] = useState(0);
  
  const [formData, setFormData] = useState({
    // Step 1: Personal
    firstName: '',
    lastName: '',
    age: '',
    gender: '',
    
    // Step 2: Demographics
    householdSize: '1',
    occupation: '',
    education: '',
    communityInvolvement: 'medium',
    
    // Step 3: Location & Contact
    phone: '',
    email: '',
    region: '',
    district: '',
    constituency: '',
    address: '',
    preferredContact: 'whatsapp',
    
    // Step 4: Political/Civic
    votingInterest: 'interested',
    keyIssues: [] as string[],
    peerInfluence: 'sometimes',
    engagementStage: 'awareness',
    isVolunteer: false,
    additionalNotes: ''
  });

  const t = translations[language as keyof typeof translations] || translations.en;
  const progress = (step / 4) * 100;

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleIssue = (issue: string) => {
    const current = formData.keyIssues;
    if (current.includes(issue)) {
      updateField('keyIssues', current.filter(i => i !== issue));
    } else if (current.length < 3) {
      updateField('keyIssues', [...current, issue]);
    }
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
          age: parseInt(formData.age) || 0,
          householdSize: parseInt(formData.householdSize) || 1,
          source: 'enhanced_web_form',
          language
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit');
      }

      setSupporterScore(data.supporter.leadScore);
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
          <CardContent className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600 mb-2">{t.yourScore}</p>
              <div className="text-4xl text-blue-600">{supporterScore}</div>
              <div className="text-xs text-gray-500 mt-1">out of 100</div>
            </div>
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
            {step === 4 && t.step4}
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
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{t.age}</Label>
                  <Input
                    type="number"
                    min="18"
                    max="120"
                    value={formData.age}
                    onChange={(e) => updateField('age', e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>{t.gender}</Label>
                  <Select value={formData.gender} onValueChange={(value) => updateField('gender', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">{t.male}</SelectItem>
                      <SelectItem value="female">{t.female}</SelectItem>
                      <SelectItem value="other">{t.other}</SelectItem>
                      <SelectItem value="prefer_not_to_say">{t.preferNotToSay}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">{t.step2}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>{t.householdSize}</Label>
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
              <div className="space-y-2">
                <Label>{t.education}</Label>
                <Select value={formData.education} onValueChange={(value) => updateField('education', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(t.educationLevels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t.communityInvolvement}</Label>
                <Select value={formData.communityInvolvement} onValueChange={(value) => updateField('communityInvolvement', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(t.involvementLevels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">{t.step3}</span>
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
              <div className="space-y-2">
                <Label>{t.email}</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                />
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
              <div className="grid grid-cols-2 gap-4">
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
              </div>
              <div className="space-y-2">
                <Label>{t.address}</Label>
                <Input
                  value={formData.address}
                  onChange={(e) => updateField('address', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>{t.preferredContact}</Label>
                <Select value={formData.preferredContact} onValueChange={(value) => updateField('preferredContact', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="whatsapp">{t.whatsapp}</SelectItem>
                    <SelectItem value="sms">{t.sms}</SelectItem>
                    <SelectItem value="call">{t.call}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-5 w-5 text-blue-600" />
                <span className="text-sm text-gray-600">{t.step4}</span>
              </div>
              <div className="space-y-2">
                <Label>{t.votingInterest}</Label>
                <Select value={formData.votingInterest} onValueChange={(value) => updateField('votingInterest', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(t.votingInterestLevels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t.keyIssues}</Label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(t.issues).map(([key, label]) => (
                    <div key={key} className="flex items-center space-x-2">
                      <Checkbox
                        id={`issue-${key}`}
                        checked={formData.keyIssues.includes(key)}
                        onCheckedChange={() => toggleIssue(key)}
                        disabled={!formData.keyIssues.includes(key) && formData.keyIssues.length >= 3}
                      />
                      <label htmlFor={`issue-${key}`} className="text-sm cursor-pointer">
                        {label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label>{t.peerInfluence}</Label>
                <Select value={formData.peerInfluence} onValueChange={(value) => updateField('peerInfluence', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(t.influenceLevels).map(([key, label]) => (
                      <SelectItem key={key} value={key}>{label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
                    <SelectItem value="engaged">{t.engaged}</SelectItem>
                    <SelectItem value="support">{t.support}</SelectItem>
                    <SelectItem value="committed">{t.committed}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="volunteer"
                  checked={formData.isVolunteer}
                  onCheckedChange={(checked) => updateField('isVolunteer', checked)}
                />
                <label htmlFor="volunteer" className="text-sm cursor-pointer">
                  {t.volunteer}
                </label>
              </div>
              <div className="space-y-2">
                <Label>{t.additionalNotes}</Label>
                <Textarea
                  value={formData.additionalNotes}
                  onChange={(e) => updateField('additionalNotes', e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          )}

          <div className="flex gap-3 mt-6">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                {t.back}
              </Button>
            )}
            {step < 4 ? (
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
