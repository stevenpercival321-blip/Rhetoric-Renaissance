import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AccessibilityProvider } from "@/hooks/useAccessibility";
import { useAuth } from "@/hooks/useAuth";
import { useAnalytics } from "@/hooks/use-analytics";
import { initGA } from "@/lib/analytics";
import { useEffect } from "react";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Garden from "@/pages/Garden";
import Quiz from "@/pages/Quiz";
import Landing from "@/pages/Landing";
import Upgrade from "@/pages/Upgrade";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";
import Flashcards from "@/pages/Flashcards";
import Figures from "@/pages/Figures";
import FigureDetail from "@/pages/FigureDetail";
import Learning from "@/pages/Learning";
import History from "@/pages/History";
import CheckoutSuccess from "@/pages/CheckoutSuccess";
import CheckoutCancel from "@/pages/CheckoutCancel";
import Progress from "@/pages/Progress";
import Settings from "@/pages/Settings";
import Challenge from "@/pages/Challenge";
import Glossary from "@/pages/Glossary";
import LoginPreview from "@/pages/LoginPreview";
import Login from "@/pages/Login";
import WhyRhetoric from "@/pages/WhyRhetoric";
import WhoBenefits from "@/pages/WhoBenefits";
import AboutResearch from "@/pages/AboutResearch";
import Friends from "@/pages/Friends";
import Admin from "@/pages/Admin";
import Students from "@/pages/Students";
import Educators from "@/pages/Educators";
import CancelSubscription from "@/pages/CancelSubscription";
import Blog, { BlogPostPage } from "@/pages/Blog";
import QuizResult from "@/pages/QuizResult";
import Layout from "@/components/Layout";
import CookieConsent from "@/components/CookieConsent";
import StreakPreview from "@/components/StreakPreview";
import BadgesPreview from "@/components/BadgesPreview";

function Router() {
  const { isAuthenticated, isLoading, isGuest, canAccess } = useAuth();
  useAnalytics();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground font-serif">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Layout>
      <Switch>
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/login-preview" component={LoginPreview} />
        <Route path="/streak-preview" component={StreakPreview} />
        <Route path="/badges-preview" component={BadgesPreview} />
        <Route path="/login" component={Login} />
        <Route path="/figures" component={Figures} />
        <Route path="/figure/:id" component={FigureDetail} />
        <Route path="/glossary" component={Glossary} />
        <Route path="/learning" component={Learning} />
        <Route path="/history" component={History} />
        <Route path="/why-rhetoric" component={WhyRhetoric} />
        <Route path="/who-benefits" component={WhoBenefits} />
        <Route path="/about-research" component={AboutResearch} />
        <Route path="/friends" component={Friends} />
        <Route path="/students" component={Students} />
        <Route path="/educators" component={Educators} />
        <Route path="/blog/:slug" component={BlogPostPage} />
        <Route path="/quiz/result" component={QuizResult} />
        <Route path="/blog" component={Blog} />
        <Route path="/challenge" component={Challenge} />
        <Route path="/" component={Landing} />
        {canAccess && <Route path="/home" component={Home} />}
        {canAccess && <Route path="/garden" component={Garden} />}
        {canAccess && <Route path="/flashcards" component={Flashcards} />}
        {canAccess && <Route path="/quiz" component={Quiz} />}
        <Route path="/upgrade" component={Upgrade} />
        {isAuthenticated && <Route path="/progress" component={Progress} />}
        {isAuthenticated && <Route path="/settings" component={Settings} />}
        {isAuthenticated && <Route path="/cancel-subscription" component={CancelSubscription} />}
        {isAuthenticated && <Route path="/checkout/success" component={CheckoutSuccess} />}
        {isAuthenticated && <Route path="/checkout/cancel" component={CheckoutCancel} />}
        {isAuthenticated && <Route path="/peacham1" component={Admin} />}
        <Route component={NotFound} />
      </Switch>
      <CookieConsent />
    </Layout>
  );
}

function App() {
  useEffect(() => {
    initGA();
    
    const handleConsentChange = (e: CustomEvent) => {
      if (e.detail === "accepted") {
        initGA();
      }
    };
    
    window.addEventListener("cookieConsentChanged", handleConsentChange as EventListener);
    return () => {
      window.removeEventListener("cookieConsentChanged", handleConsentChange as EventListener);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AccessibilityProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AccessibilityProvider>
    </QueryClientProvider>
  );
}

export default App;
