import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { UserPlus, Shield, Users, BarChart3, MessageSquare, Calendar, Sparkles, TrendingUp, Heart, CheckCircle2 } from 'lucide-react';
import thriveHeroImage from 'figma:asset/badffd8d63438ff3d7541d6578b2206330d9c8d4.png';

interface LandingPageProps {
  language: string;
  onSelectSupporter: () => void;
  onSelectAdmin: () => void;
}

const translations = {
  en: {
    hero: 'Together We',
    heroHighlight: 'THRIVE',
    tagline: 'Empowering Communities. Amplifying Voices. Building a Better Tomorrow.',
    mission: 'Join a movement that puts people first — connecting communities, tracking engagement, and creating real change across Zambia.',
    cta: 'Get Started',
    supporterTitle: 'Join as a Supporter',
    supporterDesc: 'Be part of the movement. Your voice matters, your community needs you.',
    supporterButton: 'Register Now',
    supporterFeatures: [
      'Share priorities and community concerns',
      'Receive updates on local initiatives',
      'Connect with neighbors and leaders',
      'Make your voice count'
    ],
    adminTitle: 'Campaign Dashboard',
    adminDesc: 'Powerful tools to organize, engage, and mobilize your community at scale.',
    adminButton: 'Access Dashboard',
    adminFeatures: [
      'Real-time supporter analytics',
      'Event & volunteer management',
      'Targeted communication tools',
      'Data-driven insights'
    ],
    statsSupporters: 'Community Members',
    statsRegions: 'Regions Covered',
    statsEngagement: 'Engagement Rate',
    statsEvents: 'Events Organized',
    footerTagline: 'Built for Zambia. Powered by community.',
    whyThrive: 'Why THRIVE?',
    whyPoint1: 'Culturally aligned for Zambian communities',
    whyPoint2: 'Track every supporter from awareness to action',
    whyPoint3: 'Multilingual support: English, Bemba, Nyanja',
    whyPoint4: 'Real-time analytics and automated reporting'
  },
  bem: {
    hero: 'Twalumikila Pamo',
    heroHighlight: 'THRIVE',
    tagline: 'Tukwasisha abantu. Tukula inshita. Tulenga ifyabwino.',
    mission: 'Twingeni mu movement ya bantu - tukalumikila community, track engagement, na kutumika ifyabwino mu Zambia.',
    cta: 'Tandika Nomba',
    supporterTitle: 'Twingeni nga Mulanda',
    supporterDesc: 'Mwaliba mu movement. Inshita yenu ili important.',
    supporterButton: 'Lembela Nomba',
    supporterFeatures: [
      'Ebani ifyomufwaya mu community',
      'Posheni ma-updates',
      'Monani abantu na ma leaders',
      'Mwipushe inshita'
    ],
    adminTitle: 'Campaign Dashboard',
    adminDesc: 'Ma tools yaba strong ya organize na mobilize community.',
    adminButton: 'Ingila Dashboard',
    adminFeatures: [
      'Real-time analytics',
      'Event na volunteer management',
      'Communication tools',
      'Data insights'
    ],
    statsSupporters: 'Abantu',
    statsRegions: 'Ifi Region',
    statsEngagement: 'Engagement',
    statsEvents: 'Ma Events',
    footerTagline: 'Yalengwa ku Zambia. Powered by community.',
    whyThrive: 'Nshinshi THRIVE?',
    whyPoint1: 'Aligned na Zambian communities',
    whyPoint2: 'Track supporter kufuma awareness to action',
    whyPoint3: 'English, Bemba, Nyanja',
    whyPoint4: 'Real-time analytics na automated reporting'
  },
  nya: {
    hero: 'Tonse Limodzi',
    heroHighlight: 'THRIVE',
    tagline: 'Kuthandiza anthu. Kulimbikitsa mawu. Kumanga tsogolo labwino.',
    mission: 'Lowani m\'gulu lomwe limayika anthu patsogolo - kulumikiza anthu, kuyang\'anira engagement, ndikupanga kusintha kweniweni ku Zambia.',
    cta: 'Yambani Tsopano',
    supporterTitle: 'Lowani ngati Othandiza',
    supporterDesc: 'Khalani nawo. Mawu anu ndi ofunika, dera lanu likufunikireni.',
    supporterButton: 'Lembetsani Tsopano',
    supporterFeatures: [
      'Gawani zofuna za m\'dera',
      'Landirani zosintha',
      'Lumikizani ndi anthu',
      'Mverani mawu anu'
    ],
    adminTitle: 'Campaign Dashboard',
    adminDesc: 'Zida zamphamvu zokonzera, kulumikizana, ndi kusonkhanitsa anthu.',
    adminButton: 'Lowani Dashboard',
    adminFeatures: [
      'Analytics ya nthawi yomweyo',
      'Event ndi volunteer management',
      'Matekinoloje olankhulirana',
      'Data insights'
    ],
    statsSupporters: 'Anthu',
    statsRegions: 'Madera',
    statsEngagement: 'Engagement',
    statsEvents: 'Zochitika',
    footerTagline: 'Wopangidwa ku Zambia. Powered by community.',
    whyThrive: 'Chifukwa chiyani THRIVE?',
    whyPoint1: 'Wokhudzana ndi anthu a ku Zambia',
    whyPoint2: 'Track othandiza kuyambira awareness mpaka action',
    whyPoint3: 'English, Bemba, Nyanja',
    whyPoint4: 'Real-time analytics ndi automated reporting'
  }
};

export function LandingPage({ language, onSelectSupporter, onSelectAdmin }: LandingPageProps) {
  const t = translations[language as keyof typeof translations] || translations.en;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text */}
            <div className="text-center lg:text-left">
              {/* Logo/Brand */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
                <Sparkles className="h-5 w-5 text-yellow-300" />
                <span className="tracking-wider">COMMUNITY PLATFORM</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-5xl md:text-7xl mb-4 leading-tight">
                {t.hero}
                <div className="bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-400 bg-clip-text text-transparent inline-block ml-3">
                  {t.heroHighlight}
                </div>
              </h1>

              <p className="text-xl md:text-2xl mb-6 text-blue-100">
                {t.tagline}
              </p>

              <p className="text-lg mb-8 text-blue-50 leading-relaxed max-w-xl mx-auto lg:mx-0">
                {t.mission}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  onClick={onSelectSupporter}
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 shadow-xl text-lg px-8 py-6"
                >
                  <Heart className="h-5 w-5 mr-2" />
                  {t.cta}
                </Button>
                <Button 
                  onClick={onSelectAdmin}
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 hover:bg-white/20 text-lg px-8 py-6"
                >
                  <Shield className="h-5 w-5 mr-2" />
                  {t.adminButton}
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
                <div className="text-center">
                  <div className="text-3xl mb-1">10K+</div>
                  <div className="text-sm text-blue-200">{t.statsSupporters}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-1">72</div>
                  <div className="text-sm text-blue-200">{t.statsRegions}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-1">94%</div>
                  <div className="text-sm text-blue-200">{t.statsEngagement}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-1">500+</div>
                  <div className="text-sm text-blue-200">{t.statsEvents}</div>
                </div>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
                <img 
                  src={thriveHeroImage} 
                  alt="THRIVE Community"
                  className="w-full h-auto"
                />
                {/* Overlay Badge */}
                <div className="absolute top-4 left-4 bg-green-500 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                  <div className="h-2 w-2 bg-white rounded-full animate-pulse" />
                  <span>Live Platform</span>
                </div>
              </div>
              
              {/* Floating Cards */}
              <div className="hidden lg:block absolute -left-6 top-1/4 bg-white text-gray-900 p-4 rounded-lg shadow-xl max-w-xs">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Growth</div>
                    <div className="text-sm">+234% this month</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-16 fill-white">
            <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
            <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5"></path>
            <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
          </svg>
        </div>
      </section>

      {/* Two Paths Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Choose Your Path</h2>
            <p className="text-xl text-gray-600">Whether you're joining the movement or leading it, we've got you covered.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Supporter Card */}
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 bg-gradient-to-br from-white to-blue-50 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-transparent rounded-bl-full" />
              
              <CardHeader className="text-center pb-4 relative z-10">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg">
                    <UserPlus className="h-12 w-12 text-white" />
                  </div>
                </div>
                <CardTitle className="text-3xl mb-2">{t.supporterTitle}</CardTitle>
                <CardDescription className="text-lg">
                  {t.supporterDesc}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="relative z-10">
                <ul className="space-y-4 mb-8">
                  {t.supporterFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  onClick={onSelectSupporter}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-lg py-7 shadow-lg"
                >
                  <UserPlus className="h-5 w-5 mr-2" />
                  {t.supporterButton}
                </Button>
                
                <div className="flex items-center justify-center gap-4 mt-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>No account needed</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>5 minutes</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Admin Card */}
            <Card className="border-0 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 bg-gradient-to-br from-white to-green-50 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-400/20 to-transparent rounded-bl-full" />
              
              <CardHeader className="text-center pb-4 relative z-10">
                <div className="flex justify-center mb-4">
                  <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg">
                    <Shield className="h-12 w-12 text-white" />
                  </div>
                </div>
                <CardTitle className="text-3xl mb-2">{t.adminTitle}</CardTitle>
                <CardDescription className="text-lg">
                  {t.adminDesc}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="relative z-10">
                <ul className="space-y-4 mb-8">
                  {t.adminFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  onClick={onSelectAdmin}
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white text-lg py-7 shadow-lg"
                >
                  <Shield className="h-5 w-5 mr-2" />
                  {t.adminButton}
                </Button>
                
                <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
                  <Shield className="h-4 w-4" />
                  <span>Admin credentials required</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why THRIVE Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">{t.whyThrive}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-transparent rounded-xl">
              <div className="h-12 w-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="mb-2">Cultural Alignment</h3>
                <p className="text-gray-600">{t.whyPoint1}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-green-50 to-transparent rounded-xl">
              <div className="h-12 w-12 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="mb-2">Full Funnel Tracking</h3>
                <p className="text-gray-600">{t.whyPoint2}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-purple-50 to-transparent rounded-xl">
              <div className="h-12 w-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <MessageSquare className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="mb-2">Multilingual</h3>
                <p className="text-gray-600">{t.whyPoint3}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-orange-50 to-transparent rounded-xl">
              <div className="h-12 w-12 bg-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="mb-2">Smart Analytics</h3>
                <p className="text-gray-600">{t.whyPoint4}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-12 px-4 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Users className="h-10 w-10 mx-auto mb-3" />
              <p>Supporter Database</p>
            </div>
            <div className="text-center">
              <BarChart3 className="h-10 w-10 mx-auto mb-3" />
              <p>Real-time Analytics</p>
            </div>
            <div className="text-center">
              <MessageSquare className="h-10 w-10 mx-auto mb-3" />
              <p>Mass Communication</p>
            </div>
            <div className="text-center">
              <Calendar className="h-10 w-10 mx-auto mb-3" />
              <p>Event Management</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-gray-400 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles className="h-5 w-5 text-yellow-400" />
          <span className="text-xl text-white">THRIVE</span>
        </div>
        <p>{t.footerTagline}</p>
      </footer>
    </div>
  );
}
