import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface AccessibilitySettings {
  fontSize: "normal" | "large" | "extra-large";
  dyslexiaFont: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  lineSpacing: "normal" | "relaxed" | "loose";
}

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  updateSetting: <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => void;
  resetSettings: () => void;
}

const defaultSettings: AccessibilitySettings = {
  fontSize: "normal",
  dyslexiaFont: false,
  highContrast: false,
  reducedMotion: false,
  lineSpacing: "normal",
};

const AccessibilityContext = createContext<AccessibilityContextType | null>(null);

const STORAGE_KEY = "accessibility-settings";

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return { ...defaultSettings, ...JSON.parse(saved) };
        } catch {
          return defaultSettings;
        }
      }
    }
    return defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    
    const root = document.documentElement;
    
    root.classList.remove("text-base", "text-lg", "text-xl");
    if (settings.fontSize === "large") {
      root.classList.add("text-lg");
    } else if (settings.fontSize === "extra-large") {
      root.classList.add("text-xl");
    }
    
    root.classList.toggle("dyslexia-font", settings.dyslexiaFont);
    root.classList.toggle("high-contrast", settings.highContrast);
    root.classList.toggle("reduced-motion", settings.reducedMotion);
    
    root.classList.remove("leading-normal", "leading-relaxed", "leading-loose");
    if (settings.lineSpacing === "relaxed") {
      root.classList.add("leading-relaxed");
    } else if (settings.lineSpacing === "loose") {
      root.classList.add("leading-loose");
    }
  }, [settings]);

  const updateSetting = <K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
  };

  return (
    <AccessibilityContext.Provider value={{ settings, updateSetting, resetSettings }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error("useAccessibility must be used within AccessibilityProvider");
  }
  return context;
}
