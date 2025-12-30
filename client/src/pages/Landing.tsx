import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Trophy, Users, Scroll, GraduationCap, PenTool, Briefcase, Brain, Heart, Target, UserCircle, ArrowRight, Sparkles, Share2, MessageCircle, Mail, Facebook, Twitter, School } from "lucide-react";
import FigureOfTheDay from "@/components/FigureOfTheDay";
import Leaderboard from "@/components/Leaderboard";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";
import { useState } from "react";
import { useSEO } from "@/hooks/useSEO";

function InviteFriendSection() {
  const [copied, setCopied] = useState(false);
  const siteUrl = "https://www.witandword.co.uk";
  const inviteText = "I've been learning Renaissance rhetoric on Wit and Word! Test your knowledge of Shakespeare's persuasion techniques and see if you can beat my score.";
  
  const shareLinks = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${inviteText} ${siteUrl}`)}`,
    email: `mailto:?subject=${encodeURIComponent("Challenge: Can you master the art of eloquence?")}&body=${encodeURIComponent(`${inviteText}\n\n${siteUrl}`)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(siteUrl)}&quote=${encodeURIComponent(inviteText)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(inviteText)}&url=${encodeURIComponent(siteUrl)}&hashtags=Rhetoric,Shakespeare,Quiz`,
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${inviteText} ${siteUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="mt-12 w-full max-w-2xl mx-auto">
      <Card className="bg-gradient-to-r from-amber-50 via-paper to-amber-50 border-amber-200/50" data-testid="card-invite-friend">
        <CardContent className="py-6 px-6 text-center space-y-5">
          <div>
            <Share2 className="w-10 h-10 mx-auto text-primary mb-3" />
            <h3 className="text-xl md:text-2xl font-serif font-bold text-primary mb-2">
              Share the Garden
            </h3>
            <p className="font-serif text-stone-600 text-sm">
              Invite friends to master Renaissance rhetoric with you!
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm" className="font-serif border-green-500/50 text-green-700 hover:bg-green-50" data-testid="button-invite-whatsapp">
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
            </a>
            <a href={shareLinks.email}>
              <Button variant="outline" size="sm" className="font-serif border-stone-400/50 hover:bg-stone-50" data-testid="button-invite-email">
                <Mail className="w-4 h-4 mr-2" />
                Email
              </Button>
            </a>
            <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm" className="font-serif border-blue-500/50 text-blue-700 hover:bg-blue-50" data-testid="button-invite-facebook">
                <Facebook className="w-4 h-4 mr-2" />
                Share
              </Button>
            </a>
            <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm" className="font-serif border-sky-500/50 text-sky-700 hover:bg-sky-50" data-testid="button-invite-twitter">
                <Twitter className="w-4 h-4 mr-2" />
                Tweet
              </Button>
            </a>
            <Button 
              variant="outline" 
              size="sm" 
              className="font-serif" 
              onClick={copyLink}
              data-testid="button-invite-copy"
            >
              {copied ? "Copied!" : "Copy Link"}
            </Button>
          </div>
          <div className="pt-3 border-t border-amber-200/50">
            <p className="font-serif text-stone-600 text-sm mb-3">
              Follow us for daily figures and updates
            </p>
            <a 
              href="https://www.facebook.com/witandworduk" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button 
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 font-serif"
                data-testid="button-facebook-follow"
              >
                <Facebook className="w-4 h-4 mr-2" />
                Follow on Facebook
              </Button>
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

const landingStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "Wit and Word - The Garden of Eloquence",
  "description": "Master 190+ rhetorical devices from classical antiquity to modern communication. Interactive quizzes for writers, speakers, students, and lifelong learners.",
  "url": "https://www.witandword.co.uk",
  "applicationCategory": "EducationalApplication",
  "operatingSystem": "Web Browser",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "GBP",
    "description": "Free access to 49 essential rhetorical figures"
  },
  "audience": {
    "@type": "Audience",
    "audienceType": "Writers, educators, students, public speakers, and communication enthusiasts"
  },
  "inLanguage": "en-GB"
};

export default function Landing() {
  const { user, enterGuestMode } = useAuth();
  
  useSEO({
    title: "The Garden of Eloquence - Master the Art of Rhetoric",
    description: "Master 190+ rhetorical devices from Shakespeare to modern speeches. Interactive quizzes for writers, speakers, students, and anyone who wants to communicate with power and precision.",
    canonicalUrl: "https://www.witandword.co.uk",
    structuredData: landingStructuredData,
  });

  const handleGuestMode = () => {
    enterGuestMode();
    window.location.href = "/garden";
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary leading-tight">
            The Garden of Eloquence
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-serif italic max-w-2xl mx-auto">
            Master the rhetorical figures of Tudor England and Renaissance literature through gamified learning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 my-12">
          <Card className="bg-gradient-to-br from-amber-50 to-orange-50 backdrop-blur border-amber-300">
            <CardHeader>
              <Brain className="w-10 h-10 mx-auto text-amber-600 mb-2" />
              <CardTitle className="font-serif">Sharpen Your Mind</CardTitle>
              <CardDescription className="font-serif">
                Build vocabulary, think more nimbly, and absorb timeless wisdom with daily practice
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-stone-300">
            <CardHeader>
              <BookOpen className="w-10 h-10 mx-auto text-primary mb-2" />
              <CardTitle className="font-serif">190+ Figures</CardTitle>
              <CardDescription className="font-serif">
                Comprehensive coverage from Henry Peacham's "Garden of Eloquence"
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-stone-300">
            <CardHeader>
              <Sparkles className="w-10 h-10 mx-auto text-amber-500 mb-2" />
              <CardTitle className="font-serif">Diverse Examples</CardTitle>
              <CardDescription className="font-serif">
                From Shakespeare to Star Wars, politics to pop culture—something for everyone
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-stone-300">
            <CardHeader>
              <Trophy className="w-10 h-10 mx-auto text-gold mb-2" />
              <CardTitle className="font-serif">Track Progress</CardTitle>
              <CardDescription className="font-serif">
                Save your quiz results and monitor your mastery over time
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-card/50 backdrop-blur border-stone-300">
            <CardHeader>
              <Users className="w-10 h-10 mx-auto text-primary mb-2" />
              <CardTitle className="font-serif">Head-to-Head</CardTitle>
              <CardDescription className="font-serif">
                Challenge rival scholars in rhetorical duels
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="space-y-4">
          {user ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/garden">
                <Button size="lg" className="text-xl px-10 py-6 font-serif bg-primary hover:bg-primary/90" data-testid="button-continue">
                  <Scroll className="w-5 h-5 mr-2" />
                  Continue to the Garden
                </Button>
              </a>
            </div>
          ) : (
            <>
              <div className="flex flex-col items-center gap-2">
                <a href="/login" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto min-w-[220px] text-xl px-10 py-6 font-serif bg-primary hover:bg-primary/90" data-testid="button-login">
                    <Scroll className="w-5 h-5 mr-2" />
                    Begin Your Study
                  </Button>
                </a>
                <span className="text-sm text-muted-foreground font-serif">Free to sign up — no purchase necessary</span>
              </div>
              <p className="text-base text-muted-foreground font-serif mt-4">
                Don't feel the need to sign up right away?{" "}
                <button 
                  onClick={handleGuestMode}
                  className="text-primary hover:text-primary/80 underline underline-offset-2 cursor-pointer"
                  data-testid="link-guest"
                >
                  Try as guest first
                </button>{" "}
                to explore freely, or sign in to save your progress across devices.
              </p>
              
              <div className="mt-6 p-4 bg-amber-50/50 border border-amber-200 rounded-lg max-w-md mx-auto">
                <p className="text-sm font-serif font-medium text-amber-800 mb-2">When you sign up, you'll unlock:</p>
                <ul className="text-sm font-serif text-amber-700 space-y-1">
                  <li className="flex items-center gap-2">
                    <span className="text-amber-600">✓</span> Unlimited quizzes (guests limited to 4)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-600">✓</span> Track your progress & compete on leaderboards
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-600">✓</span> Spaced repetition flashcards
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-amber-600">✓</span> Sync across all your devices
                  </li>
                </ul>
                <p className="text-xs text-amber-600 mt-3 pt-2 border-t border-amber-200 font-medium">No purchase necessary — completely free</p>
              </div>
            </>
          )}
        </div>

        <div className="mt-16 p-6 bg-paper/60 border border-stone-300 rounded-lg max-w-2xl mx-auto">
          <blockquote className="text-lg font-serif italic text-stone-700">
            "Eloquence is the power to translate a truth into language perfectly intelligible to the person to whom you speak."
          </blockquote>
          <p className="text-sm text-muted-foreground mt-2 font-serif">— Ralph Waldo Emerson</p>
        </div>

        <div className="mt-12 w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <FigureOfTheDay />
          <Leaderboard />
        </div>

        <InviteFriendSection />

        <div className="mt-16 w-full max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            Who Benefits from Rhetorical Mastery?
          </h2>
          <p className="text-lg text-muted-foreground font-serif mb-8 max-w-3xl mx-auto">
            The art of eloquent expression enriches communication across every field and endeavour.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            <Card className="bg-card/50 backdrop-blur border-stone-300 text-center py-4">
              <GraduationCap className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="font-serif text-sm">Teachers & Educators</p>
            </Card>
            <Card className="bg-card/50 backdrop-blur border-stone-300 text-center py-4">
              <PenTool className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="font-serif text-sm">Writers & Creatives</p>
            </Card>
            <Card className="bg-card/50 backdrop-blur border-stone-300 text-center py-4">
              <Briefcase className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="font-serif text-sm">Business Professionals</p>
            </Card>
            <Card className="bg-card/50 backdrop-blur border-stone-300 text-center py-4">
              <Brain className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="font-serif text-sm">Therapists & Practitioners</p>
            </Card>
            <Card className="bg-card/50 backdrop-blur border-stone-300 text-center py-4">
              <Heart className="w-8 h-8 mx-auto text-rose-600 mb-2" />
              <p className="font-serif text-sm">Seniors & Lifelong Learners</p>
            </Card>
            <Card className="bg-card/50 backdrop-blur border-stone-300 text-center py-4">
              <Target className="w-8 h-8 mx-auto text-sky-600 mb-2" />
              <p className="font-serif text-sm">Critical Thinkers</p>
            </Card>
          </div>

          <Link href="/who-benefits" className="inline-flex items-center text-primary hover:underline font-serif font-medium" data-testid="link-who-benefits">
            Learn more about who benefits <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="mt-16 w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="bg-gradient-to-br from-blue-50 to-stone-50 border-blue-200" data-testid="card-students">
            <CardContent className="py-8 px-6">
              <GraduationCap className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-serif font-bold text-blue-800 mb-3">
                For Students
              </h3>
              <p className="font-serif text-stone-700 mb-4 text-sm">
                Revising for GCSE or A-Level English? Every device is tagged by exam level with examples from your set texts.
              </p>
              <ul className="font-serif text-sm text-stone-600 space-y-1 mb-5">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Covers AQA, Edexcel, and OCR specifications
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  Macbeth, Romeo & Juliet, The Great Gatsby
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  Spaced repetition for exam retention
                </li>
              </ul>
              <Link href="/students">
                <Button className="font-serif bg-blue-600 hover:bg-blue-700" data-testid="button-students-info">
                  Student Resources <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-stone-50 border-green-200" data-testid="card-educators">
            <CardContent className="py-8 px-6">
              <School className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-serif font-bold text-green-800 mb-3">
                For Educators
              </h3>
              <p className="font-serif text-stone-700 mb-4 text-sm">
                100% curriculum coverage for GCSE and A-Level English. All figures mapped to exam board specifications.
              </p>
              <ul className="font-serif text-sm text-stone-600 space-y-1 mb-5">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Ready-made classroom resources
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  Student progress tracking
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  School licensing available
                </li>
              </ul>
              <Link href="/educators">
                <Button className="font-serif bg-green-600 hover:bg-green-700" data-testid="button-educators-info">
                  Educator Information <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
