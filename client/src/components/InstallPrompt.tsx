import { useState, useEffect } from "react";
import { X, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

const VISIT_COUNT_KEY = "witandword_visit_count";
const PROMPT_DISMISSED_KEY = "witandword_install_prompt_dismissed";

function isIOS() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent);
}

function isAndroid() {
  return /Android/.test(navigator.userAgent);
}

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || 
         (window.navigator as any).standalone === true;
}

export default function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    if (isStandalone()) return;
    
    const dismissed = localStorage.getItem(PROMPT_DISMISSED_KEY);
    if (dismissed === "true") return;

    const visits = parseInt(localStorage.getItem(VISIT_COUNT_KEY) || "0", 10) + 1;
    localStorage.setItem(VISIT_COUNT_KEY, visits.toString());

    if (visits >= 3) {
      const timer = setTimeout(() => setShowPrompt(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    localStorage.setItem(PROMPT_DISMISSED_KEY, "true");
    setShowPrompt(false);
  };

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 md:hidden z-50 animate-in slide-in-from-bottom-4">
      <div className="bg-white border border-stone-200 rounded-xl shadow-lg p-4">
        <button 
          onClick={handleDismiss}
          className="absolute top-2 right-2 text-stone-400 hover:text-stone-600"
          aria-label="Dismiss"
        >
          <X className="w-5 h-5" />
        </button>
        
        {!showInstructions ? (
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="flex-1 pr-4">
              <p className="font-serif font-semibold text-stone-800 text-sm">
                Add to Home Screen
              </p>
              <p className="text-xs text-stone-600 mt-1">
                Get quick access like an app - no download needed
              </p>
              <Button 
                size="sm" 
                variant="link" 
                className="text-primary p-0 h-auto mt-2 font-serif text-xs"
                onClick={() => setShowInstructions(true)}
              >
                Show me how
              </Button>
            </div>
          </div>
        ) : (
          <div className="pr-6">
            <p className="font-serif font-semibold text-stone-800 text-sm mb-3">
              {isIOS() ? "On iPhone/iPad:" : isAndroid() ? "On Android:" : "To install:"}
            </p>
            {isIOS() ? (
              <ol className="text-xs text-stone-600 space-y-2 font-serif">
                <li className="flex gap-2">
                  <span className="font-bold text-primary">1.</span>
                  Tap the Share button (square with arrow)
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-primary">2.</span>
                  Scroll down and tap "Add to Home Screen"
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-primary">3.</span>
                  Tap "Add" in the top right
                </li>
              </ol>
            ) : (
              <ol className="text-xs text-stone-600 space-y-2 font-serif">
                <li className="flex gap-2">
                  <span className="font-bold text-primary">1.</span>
                  Tap the menu (three dots)
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-primary">2.</span>
                  Tap "Add to Home Screen" or "Install app"
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-primary">3.</span>
                  Confirm by tapping "Add"
                </li>
              </ol>
            )}
            <Button 
              size="sm" 
              className="mt-4 font-serif text-xs w-full"
              onClick={handleDismiss}
            >
              Got it
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
