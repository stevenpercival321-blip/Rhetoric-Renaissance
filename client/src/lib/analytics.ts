declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

const COOKIE_CONSENT_KEY = "cookie_consent";

export const hasAnalyticsConsent = (): boolean => {
  return localStorage.getItem(COOKIE_CONSENT_KEY) === "accepted";
};

let gaInitialized = false;

const GA_MEASUREMENT_ID = 'G-01SXFSJDWE';

export const initGA = () => {
  if (gaInitialized) return;
  if (!hasAnalyticsConsent()) return;

  const measurementId = GA_MEASUREMENT_ID;

  const script1 = document.createElement('script');
  script1.async = true;
  script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script1);

  const script2 = document.createElement('script');
  script2.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${measurementId}');
  `;
  document.head.appendChild(script2);
  
  gaInitialized = true;
};

export const trackPageView = (url: string) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: url
  });
};

export const trackEvent = (
  action: string, 
  category?: string, 
  label?: string, 
  value?: number
) => {
  if (typeof window === 'undefined' || !window.gtag) return;
  
  window.gtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};
