import React from "react";
import Navigation from "./Navigation";
import bgImage from "@assets/generated_images/aged_parchment_paper_texture_with_subtle_ink_stains.png";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen font-body text-foreground relative selection:bg-primary/20 selection:text-primary-foreground">
      {/* Background Layer */}
      <div 
        className="fixed inset-0 z-[-1] opacity-60 pointer-events-none"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'multiply'
        }}
      />
      
      {/* Texture Overlay for more grain */}
      <div className="fixed inset-0 z-[-1] opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="py-8 text-center text-muted-foreground text-sm font-serif border-t border-stone-300/50 mt-12 space-y-2">
        <p>Inspired by Tudor Rhetoric & The Garden of Eloquence (1577)</p>
        <p>
          <a href="/learning" className="underline hover:text-primary transition-colors">How It Works</a>
          <span className="mx-2">|</span>
          <a href="/students" className="underline hover:text-primary transition-colors">For Students</a>
          <span className="mx-2">|</span>
          <a href="/educators" className="underline hover:text-primary transition-colors">For Educators</a>
          <span className="mx-2">|</span>
          <a href="/about-research" className="underline hover:text-primary transition-colors">About Our Research</a>
          <span className="mx-2">|</span>
          <a href="/social-card" className="underline hover:text-primary transition-colors">Figure of the Day Card</a>
          <span className="mx-2">|</span>
          <a href="/privacy" className="underline hover:text-primary transition-colors">Privacy & Cookie Policy</a>
          <span className="mx-2">|</span>
          <a href="/friends" className="underline hover:text-primary transition-colors">Friends & Links</a>
          <span className="mx-2">|</span>
          <a href="mailto:admin@witandword.co.uk" className="underline hover:text-primary transition-colors">Contact Us</a>
        </p>
      </footer>
    </div>
  );
}
