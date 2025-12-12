import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Cookie, X } from "lucide-react";

const COOKIE_CONSENT_KEY = "cookie_consent";

export type ConsentStatus = "accepted" | "rejected" | null;

export function getConsentStatus(): ConsentStatus {
  const stored = localStorage.getItem(COOKIE_CONSENT_KEY);
  if (stored === "accepted" || stored === "rejected") {
    return stored;
  }
  return null;
}

export function setConsentStatus(status: "accepted" | "rejected") {
  localStorage.setItem(COOKIE_CONSENT_KEY, status);
}

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = getConsentStatus();
    if (consent === null) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    setConsentStatus("accepted");
    setShowBanner(false);
    window.dispatchEvent(new CustomEvent("cookieConsentChanged", { detail: "accepted" }));
  };

  const handleReject = () => {
    setConsentStatus("rejected");
    setShowBanner(false);
    window.dispatchEvent(new CustomEvent("cookieConsentChanged", { detail: "rejected" }));
  };

  if (!showBanner) return null;

  return (
    <div 
      className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-paper border-t border-stone-300 shadow-lg animate-in slide-in-from-bottom duration-300"
      role="dialog"
      aria-label="Cookie consent"
      data-testid="cookie-consent-banner"
    >
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Cookie className="w-8 h-8 text-primary shrink-0 hidden sm:block" />
          
          <div className="flex-1 space-y-2">
            <p className="text-sm font-serif text-foreground">
              We use cookies to analyse site traffic and improve your experience. 
              By clicking "Accept", you consent to our use of analytics cookies.
            </p>
            <p className="text-xs text-muted-foreground font-serif">
              <Link href="/privacy" className="underline hover:text-primary">
                Read our Privacy & Cookie Policy
              </Link>
            </p>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={handleReject}
              className="flex-1 sm:flex-initial font-serif"
              data-testid="button-reject-cookies"
            >
              Reject
            </Button>
            <Button
              size="sm"
              onClick={handleAccept}
              className="flex-1 sm:flex-initial font-serif"
              data-testid="button-accept-cookies"
            >
              Accept
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
