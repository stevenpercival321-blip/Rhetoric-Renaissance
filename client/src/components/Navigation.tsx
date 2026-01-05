import React from "react";
import { Link, useLocation } from "wouter";
import { Feather, Scroll, GraduationCap, LogOut, Crown, Layers, Brain, BarChart3, Settings, BookOpen, UserCircle, History, PenLine } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@shared/schema";
import AccessibilityPanel from "./AccessibilityPanel";

export default function Navigation() {
  const [location] = useLocation();
  const { isAuthenticated, user, isPremium, isGuest, canAccess } = useAuth();
  const typedUser = user as User | undefined;

  const authLinks = [
    { href: "/home", label: "Home", icon: Feather },
    { href: "/garden", label: "The Garden", icon: Scroll },
    { href: "/glossary", label: "Glossary", icon: BookOpen },
    { href: "/flashcards", label: "Flashcards", icon: Layers },
    { href: "/quiz", label: "Quiz", icon: GraduationCap },
    { href: "/history", label: "History", icon: History },
    { href: "/progress", label: "Progress", icon: BarChart3 },
    { href: "/blog", label: "Blog", icon: PenLine },
  ];

  const guestLinks = [
    { href: "/garden", label: "The Garden", icon: Scroll },
    { href: "/glossary", label: "Glossary", icon: BookOpen },
    { href: "/flashcards", label: "Flashcards", icon: Layers },
    { href: "/quiz", label: "Quiz", icon: GraduationCap },
    { href: "/history", label: "History", icon: History },
    { href: "/blog", label: "Blog", icon: PenLine },
  ];

  const publicLinks = [
    { href: "/learning", label: "How It Works", icon: Brain },
    { href: "/history", label: "History", icon: History },
    { href: "/figures", label: "The Garden", icon: Scroll },
    { href: "/glossary", label: "Glossary", icon: BookOpen },
    { href: "/blog", label: "Blog", icon: PenLine },
  ];

  return (
    <nav className="border-b border-stone-300 bg-paper/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <Feather className="w-6 h-6 text-primary rotate-[-45deg]" />
          <span className="font-serif text-xl font-bold text-foreground tracking-tight">
            Garden of Eloquence
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-4">
          {!canAccess && publicLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-300 font-serif text-sm sm:text-base",
                  isActive
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-stone-200/50"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{link.label}</span>
              </Link>
            );
          })}
          {/* Hide main nav links on mobile when user has access (bottom nav handles it) */}
          <div className="hidden md:flex items-center gap-1">
            {isGuest && guestLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-300 font-serif text-sm sm:text-base",
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-stone-200/50"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{link.label}</span>
                </Link>
              );
            })}
            {isAuthenticated && authLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-300 font-serif text-sm sm:text-base",
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-stone-200/50"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{link.label}</span>
                </Link>
              );
            })}
          </div>
          
          {isGuest && (
            <div className="flex items-center gap-2 ml-2 pl-2 border-l border-stone-300">
              <div className="flex items-center gap-1 px-2 py-1 bg-stone-100 rounded-md border border-stone-300">
                <UserCircle className="w-4 h-4 text-stone-500" />
                <span className="text-xs font-serif text-stone-600 hidden sm:inline">Guest</span>
              </div>
              <a 
                href="/login"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium bg-primary hover:bg-primary/90 text-white font-serif h-8 rounded-md px-3"
                data-testid="button-nav-signin"
              >
                <span className="hidden sm:inline">Sign In</span>
                <span className="sm:hidden">Sign In</span>
              </a>
            </div>
          )}
          
          {isAuthenticated && !isPremium && (
            <Link
              href="/upgrade"
              data-testid="button-nav-upgrade"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium bg-amber-600 hover:bg-amber-700 text-white font-serif h-8 rounded-md px-3"
            >
              <Crown className="w-4 h-4" />
              <span className="hidden sm:inline">Upgrade</span>
            </Link>
          )}

          {isAuthenticated && isPremium && (
            <div className="flex items-center gap-1 px-2 py-1 bg-amber-100 rounded-md border border-amber-300">
              <Crown className="w-4 h-4 text-amber-600" />
              <span className="text-xs font-serif text-amber-700 hidden sm:inline">Scholar</span>
            </div>
          )}
          
          {isAuthenticated && typedUser && (
            <div className="flex items-center gap-3 ml-2 pl-2 border-l border-stone-300">
              <div className="hidden md:flex items-center gap-2">
                {typedUser.profileImageUrl && (
                  <img 
                    src={typedUser.profileImageUrl} 
                    alt="Profile" 
                    className="w-8 h-8 rounded-full object-cover border border-stone-300"
                  />
                )}
                <span className="text-sm font-serif text-muted-foreground">
                  {typedUser.firstName || typedUser.email}
                </span>
              </div>
              <Link 
                href="/settings"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium hover:bg-accent hover:text-accent-foreground font-serif h-8 rounded-md px-3"
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline sr-only">Settings</span>
              </Link>
              <a 
                href="/api/logout"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium hover:bg-accent hover:text-accent-foreground font-serif h-8 rounded-md px-3"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Log Out</span>
              </a>
            </div>
          )}
          
          <AccessibilityPanel />
        </div>
      </div>
    </nav>
  );
}
