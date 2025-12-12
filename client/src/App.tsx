import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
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
import Flashcards from "@/pages/Flashcards";
import Battle from "@/pages/Battle";
import BattlePlay from "@/pages/BattlePlay";
import CheckoutSuccess from "@/pages/CheckoutSuccess";
import CheckoutCancel from "@/pages/CheckoutCancel";
import Layout from "@/components/Layout";
import CookieConsent from "@/components/CookieConsent";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();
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
        {!isAuthenticated ? (
          <Route path="/" component={Landing} />
        ) : (
          <>
            <Route path="/" component={Home} />
            <Route path="/garden" component={Garden} />
            <Route path="/flashcards" component={Flashcards} />
            <Route path="/quiz" component={Quiz} />
            <Route path="/battle" component={Battle} />
            <Route path="/battle/:id" component={BattlePlay} />
            <Route path="/upgrade" component={Upgrade} />
            <Route path="/checkout/success" component={CheckoutSuccess} />
            <Route path="/checkout/cancel" component={CheckoutCancel} />
          </>
        )}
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
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
