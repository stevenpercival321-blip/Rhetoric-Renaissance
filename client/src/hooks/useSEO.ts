import { useEffect } from "react";

interface SEOConfig {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogType?: string;
  structuredData?: object;
}

export function useSEO({ title, description, canonicalUrl, ogType = "website", structuredData }: SEOConfig) {
  useEffect(() => {
    const fullTitle = `${title} | Wit and Word`;
    document.title = fullTitle;

    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? "property" : "name";
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("og:title", fullTitle, true);
    setMeta("og:description", description, true);
    setMeta("og:type", ogType, true);
    setMeta("twitter:title", fullTitle);
    setMeta("twitter:description", description);

    if (canonicalUrl) {
      setMeta("og:url", canonicalUrl, true);
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", canonicalUrl);
    }

    if (structuredData) {
      let script = document.querySelector('script[data-seo="structured-data"]') as HTMLScriptElement;
      if (!script) {
        script = document.createElement("script");
        script.setAttribute("type", "application/ld+json");
        script.setAttribute("data-seo", "structured-data");
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify(structuredData);
    }

    return () => {
      document.title = "Wit and Word - The Garden of Eloquence";
      const script = document.querySelector('script[data-seo="structured-data"]');
      if (script) script.remove();
    };
  }, [title, description, canonicalUrl, ogType, structuredData]);
}
