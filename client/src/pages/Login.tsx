import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, ArrowLeft, Loader2, AlertCircle, Sparkles, Shield, Smartphone, Link2, ChevronDown, ChevronUp } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { trackEvent } from "@/lib/analytics";

export default function Login() {
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [showPasteLink, setShowPasteLink] = useState(false);
  const [pastedLink, setPastedLink] = useState("");
  const [, setLocation] = useLocation();
  
  const errorParam = new URLSearchParams(window.location.search).get('error');

  const handlePasteLink = () => {
    if (!pastedLink.trim()) return;
    
    const trimmedLink = pastedLink.trim();
    
    // Extract token from various URL formats
    let token: string | null = null;
    
    try {
      // Try parsing as full URL first
      const url = new URL(trimmedLink);
      if (url.pathname.includes('/api/auth/verify/')) {
        token = url.pathname.split('/api/auth/verify/').pop()?.split('?')[0] || null;
      }
    } catch {
      // If not a valid URL, try extracting directly
      if (trimmedLink.includes('/api/auth/verify/')) {
        token = trimmedLink.split('/api/auth/verify/').pop()?.split('?')[0] || null;
      }
    }
    
    // Validate token format (should be 64 hex characters)
    if (token && /^[a-f0-9]{64}$/i.test(token)) {
      // Use relative URL to stay within the PWA's origin sandbox
      // This prevents www/non-www domain mismatch issues on iOS
      window.location.href = `/api/auth/verify/${token}`;
    } else {
      alert('This doesn\'t look like a valid sign-in link. Please copy the full link from your email (it should end with a long code).');
    }
  };

  const sendMagicLink = useMutation({
    mutationFn: async (email: string) => {
      const res = await fetch('/api/auth/magic-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to send magic link');
      }
      
      return res.json();
    },
    onSuccess: () => {
      setEmailSent(true);
      trackEvent('magic_link_sent', 'Login', 'email_form');
    },
  });

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMagicLink.mutate(email);
  };

  if (emailSent) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50/30 to-stone-100 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="w-full max-w-md border-amber-200/60 shadow-2xl bg-gradient-to-b from-amber-50/80 to-white">
            <CardHeader className="text-center space-y-4 pb-2">
              <motion.div 
                className="mx-auto w-20 h-20 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full flex items-center justify-center shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <Mail className="w-10 h-10 text-emerald-600" />
              </motion.div>
              <CardTitle className="text-2xl font-serif text-amber-900">Check Your Email</CardTitle>
              <CardDescription className="text-base text-stone-600">
                We've sent a magic link to <strong className="text-amber-800">{email}</strong>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 text-center px-8 pb-8">
              <div className="bg-amber-50/50 border border-amber-200/50 rounded-lg p-4">
                <p className="text-sm text-stone-600">
                  Click the link in your email to sign in. The link expires in 15 minutes.
                </p>
              </div>
              
              <div className="bg-stone-50 border border-stone-200/50 rounded-lg p-4 text-left">
                <p className="text-xs text-stone-500 mb-2 font-medium uppercase tracking-wide">Didn't receive it?</p>
                <p className="text-sm text-stone-600">
                  Check your spam folder, or request a new link below. You can request a new link anytime.
                </p>
              </div>

              <div className="bg-blue-50/50 border border-blue-200/50 rounded-lg p-4 text-left" data-testid="paste-link-card">
                <button
                  onClick={() => setShowPasteLink(!showPasteLink)}
                  className="w-full flex items-center justify-between text-left"
                  data-testid="button-toggle-paste-link"
                >
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">Using iPhone home screen app?</span>
                  </div>
                  {showPasteLink ? (
                    <ChevronUp className="w-4 h-4 text-blue-600" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-blue-600" />
                  )}
                </button>
                
                {showPasteLink && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 space-y-3"
                  >
                    <div className="text-sm text-stone-600 space-y-2">
                      <p className="font-medium text-stone-700">Important: Don't tap the link first!</p>
                      <ol className="list-decimal list-inside space-y-1 text-xs">
                        <li>Open your email app</li>
                        <li><strong>Long-press</strong> (hold) the sign-in link</li>
                        <li>Tap "Copy Link" from the menu</li>
                        <li>Come back here and paste it below</li>
                      </ol>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="paste-link" className="font-serif text-stone-700 text-sm">Paste your sign-in link</Label>
                      <Input
                        id="paste-link"
                        type="text"
                        placeholder="https://www.witandword.co.uk/api/auth/verify/..."
                        value={pastedLink}
                        onChange={(e) => setPastedLink(e.target.value)}
                        className="h-10 border-stone-300 focus:border-blue-400 focus:ring-blue-400 text-sm"
                        data-testid="input-paste-link"
                      />
                    </div>
                    <Button 
                      onClick={handlePasteLink}
                      className="w-full h-10 font-serif text-sm bg-blue-600 hover:bg-blue-700"
                      disabled={!pastedLink.trim()}
                      data-testid="button-use-pasted-link"
                    >
                      <Link2 className="w-4 h-4 mr-2" />
                      Sign In With Pasted Link
                    </Button>
                  </motion.div>
                )}
              </div>

              <Button 
                variant="outline" 
                className="font-serif border-amber-300 hover:bg-amber-50"
                onClick={() => {
                  setEmailSent(false);
                  sendMagicLink.reset();
                }}
                data-testid="button-back-signin"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Request New Link
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50/30 to-stone-100 flex items-center justify-center p-4">
      <motion.div 
        className="w-full max-w-md space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center space-y-2 mb-8">
          <Link href="/">
            <a className="inline-block group">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Sparkles className="w-6 h-6 text-amber-600 group-hover:text-amber-700 transition-colors" />
                <h1 className="text-3xl font-serif font-bold text-amber-900 group-hover:text-amber-800 transition-colors">Wit & Word</h1>
                <Sparkles className="w-6 h-6 text-amber-600 group-hover:text-amber-700 transition-colors" />
              </div>
              <p className="text-sm text-stone-500 font-serif italic">The Garden of Eloquence</p>
            </a>
          </Link>
        </div>

        {errorParam && (
          <motion.div 
            className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-red-700">
              {errorParam === 'invalid' && 'This sign-in link has expired or is invalid. Please request a new one below.'}
              {errorParam === 'server' && 'Something went wrong. Please try again.'}
            </div>
          </motion.div>
        )}

        <Card className="border-amber-200/60 shadow-2xl bg-gradient-to-b from-amber-50/80 to-white overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400" />
          <CardHeader className="text-center pb-2 pt-6">
            <CardTitle className="text-2xl font-serif text-amber-900">Welcome, Scholar</CardTitle>
            <CardDescription className="text-stone-500">Enter your email to receive a sign-in link</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 px-8 pb-8">
            {sendMagicLink.error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                {sendMagicLink.error.message}
              </div>
            )}

            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="font-serif text-stone-700">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="scholar@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 border-stone-300 focus:border-amber-400 focus:ring-amber-400"
                  disabled={sendMagicLink.isPending}
                  data-testid="input-email"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full h-12 font-serif text-base bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 shadow-lg hover:shadow-xl transition-all duration-200"
                disabled={sendMagicLink.isPending}
                data-testid="button-send-magic-link"
              >
                {sendMagicLink.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 mr-2" />
                    Send Magic Link
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-stone-200/60 bg-stone-50/50" data-testid="info-magic-links">
          <CardContent className="py-4 px-5">
            <p className="text-xs font-medium text-stone-500 uppercase tracking-wide mb-3">How it works</p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-amber-700" />
                </div>
                <p className="text-sm text-stone-600">
                  <strong className="text-stone-700">No password needed.</strong> We'll email you a secure link that signs you in instantly.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <Smartphone className="w-4 h-4 text-amber-700" />
                </div>
                <p className="text-sm text-stone-600">
                  <strong className="text-stone-700">New device?</strong> Just enter your email again to get a fresh link. Request as many as you need.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <p className="text-xs text-center text-stone-400 pt-2">
          By signing in, you agree to our{" "}
          <Link href="/terms" className="underline hover:text-amber-700">Terms</Link>
          {" "}and{" "}
          <Link href="/privacy" className="underline hover:text-amber-700">Privacy Policy</Link>
        </p>

        <div className="text-center">
          <Link href="/">
            <Button variant="ghost" className="font-serif text-stone-500 hover:text-amber-700 hover:bg-amber-50" data-testid="button-continue-guest">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue as Guest
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
