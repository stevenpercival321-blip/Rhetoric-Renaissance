import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";

export default function Login() {
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [location] = useLocation();
  
  const errorParam = new URLSearchParams(window.location.search).get('error');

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
    },
  });

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMagicLink.mutate(email);
  };

  if (emailSent) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-stone-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-stone-300 shadow-xl">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
              <Mail className="w-8 h-8 text-emerald-600" />
            </div>
            <CardTitle className="text-2xl font-serif text-primary">Check Your Email</CardTitle>
            <CardDescription className="text-base">
              We've sent a magic link to <strong>{email}</strong>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <p className="text-sm text-muted-foreground">
              Click the link in your email to sign in. The link expires in 15 minutes.
            </p>
            <Button 
              variant="outline" 
              className="font-serif"
              onClick={() => {
                setEmailSent(false);
                sendMagicLink.reset();
              }}
              data-testid="button-back-signin"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Sign In
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-stone-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2 mb-8">
          <Link href="/">
            <a className="inline-block">
              <h1 className="text-3xl font-serif font-bold text-primary">Wit & Word</h1>
              <p className="text-sm text-muted-foreground font-serif italic">The Garden of Eloquence</p>
            </a>
          </Link>
        </div>

        {errorParam && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-red-700">
              {errorParam === 'invalid' && 'This sign-in link has expired or is invalid. Please request a new one.'}
              {errorParam === 'server' && 'Something went wrong. Please try again.'}
            </div>
          </div>
        )}

        <Card className="border-stone-300 shadow-xl">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-xl font-serif">Welcome, Scholar</CardTitle>
            <CardDescription>Sign in to track your progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {sendMagicLink.error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                {sendMagicLink.error.message}
              </div>
            )}

            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="font-serif">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="scholar@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12"
                  disabled={sendMagicLink.isPending}
                  data-testid="input-email"
                />
              </div>
              <Button 
                type="submit" 
                className="w-full h-12 font-serif text-base"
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

            <p className="text-xs text-center text-muted-foreground pt-4">
              By signing in, you agree to our{" "}
              <Link href="/terms" className="underline hover:text-primary">Terms</Link>
              {" "}and{" "}
              <Link href="/privacy" className="underline hover:text-primary">Privacy Policy</Link>
            </p>
          </CardContent>
        </Card>

        <div className="text-center">
          <Link href="/">
            <Button variant="ghost" className="font-serif text-muted-foreground" data-testid="button-continue-guest">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Continue as Guest
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
