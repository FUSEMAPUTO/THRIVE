import React, { useState } from 'react';
import { useAuth } from './AuthProvider';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Shield, Sparkles } from 'lucide-react';

interface LoginProps {
  language: string;
}

const translations = {
  en: {
    title: 'THRIVE Admin Portal',
    description: 'Access your campaign organizing dashboard',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    email: 'Email',
    password: 'Password',
    name: 'Full Name',
    signInButton: 'Sign In',
    signUpButton: 'Create Account',
    emailPlaceholder: 'you@example.com',
    passwordPlaceholder: '••••••••',
    namePlaceholder: 'John Doe'
  },
  bem: {
    title: 'THRIVE Admin Portal',
    description: 'Ingila ku dashboard yenu',
    signIn: 'Ingila',
    signUp: 'Lembela',
    email: 'Email',
    password: 'Password',
    name: 'Ishina Lyonse',
    signInButton: 'Ingila',
    signUpButton: 'Lembela',
    emailPlaceholder: 'you@example.com',
    passwordPlaceholder: '••••••••',
    namePlaceholder: 'Ishina Lyenu'
  },
  nya: {
    title: 'THRIVE Admin Portal',
    description: 'Lowani mu dashboard yanu',
    signIn: 'Lowani',
    signUp: 'Lembani',
    email: 'Email',
    password: 'Password',
    name: 'Dzina Lonse',
    signInButton: 'Lowani',
    signUpButton: 'Lembani Account',
    emailPlaceholder: 'you@example.com',
    passwordPlaceholder: '••••••••',
    namePlaceholder: 'Dzina Lanu'
  }
};

export function Login({ language }: LoginProps) {
  const { signIn, signUp } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpName, setSignUpName] = useState('');

  const t = translations[language as keyof typeof translations] || translations.en;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signIn(signInEmail, signInPassword);
    } catch (err: any) {
      console.error('Sign in error:', err);
      // Provide helpful error message
      if (err.message?.includes('Invalid login credentials')) {
        setError('Invalid email or password. Please check your credentials or sign up first.');
      } else {
        setError(err.message || 'Failed to sign in');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signUp(signUpEmail, signUpPassword, signUpName);
    } catch (err: any) {
      setError(err.message || 'Failed to sign up');
      console.error('Sign up error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 p-4">
      <Card className="w-full max-w-md shadow-2xl border-0">
        <CardHeader className="text-center pb-6">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl blur-lg opacity-50"></div>
              <div className="relative p-4 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl">
                <Shield className="h-12 w-12 text-white" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-orange-500" />
            <CardTitle className="text-2xl">{t.title}</CardTitle>
          </div>
          <CardDescription className="text-base">{t.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-orange-50 border-2 border-orange-200 rounded-lg">
            <p className="text-sm text-gray-800">
              <strong className="text-orange-600">First time?</strong> Use the <strong>Sign Up</strong> tab below to create your admin account and access the full THRIVE platform.
            </p>
          </div>
          <Tabs defaultValue="signup">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">{t.signIn}</TabsTrigger>
              <TabsTrigger value="signup">{t.signUp}</TabsTrigger>
            </TabsList>
            
            <TabsContent value="signin">
              <form onSubmit={handleSignIn} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signin-email">{t.email}</Label>
                  <Input
                    id="signin-email"
                    type="email"
                    placeholder={t.emailPlaceholder}
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signin-password">{t.password}</Label>
                  <Input
                    id="signin-password"
                    type="password"
                    placeholder={t.passwordPlaceholder}
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    required
                  />
                </div>
                {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">{error}</p>}
                <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800" disabled={loading}>
                  {loading ? '...' : t.signInButton}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="signup">
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-name">{t.name}</Label>
                  <Input
                    id="signup-name"
                    type="text"
                    placeholder={t.namePlaceholder}
                    value={signUpName}
                    onChange={(e) => setSignUpName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">{t.email}</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder={t.emailPlaceholder}
                    value={signUpEmail}
                    onChange={(e) => setSignUpEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">{t.password}</Label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder={t.passwordPlaceholder}
                    value={signUpPassword}
                    onChange={(e) => setSignUpPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
                {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">{error}</p>}
                <Button type="submit" className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800" disabled={loading}>
                  {loading ? '...' : t.signUpButton}
                </Button>
                <p className="text-xs text-center text-gray-500 mt-2">
                  By signing up, you'll gain access to all THRIVE campaign management tools.
                </p>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
