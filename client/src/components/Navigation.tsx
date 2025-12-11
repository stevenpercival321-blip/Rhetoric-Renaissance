import React from "react";
import { Link, useLocation } from "wouter";
import { Feather, Scroll, GraduationCap, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import type { User } from "@shared/schema";

export default function Navigation() {
  const [location] = useLocation();
  const { isAuthenticated, user } = useAuth();
  const typedUser = user as User | undefined;

  const links = [
    { href: "/", label: "Home", icon: Feather },
    { href: "/garden", label: "The Garden", icon: Scroll },
    { href: "/quiz", label: "Quiz", icon: GraduationCap },
  ];

  return (
    <nav className="border-b border-stone-300 bg-paper/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Feather className="w-6 h-6 text-primary rotate-[-45deg]" />
          <span className="font-serif text-xl font-bold text-foreground tracking-tight">
            Garden of Eloquence
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-4">
          {isAuthenticated && links.map((link) => {
            const Icon = link.icon;
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href}>
                <a
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-300 font-serif text-sm sm:text-base",
                    isActive
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-stone-200/50"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{link.label}</span>
                </a>
              </Link>
            );
          })}
          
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
              <a href="/api/logout">
                <Button variant="ghost" size="sm" className="font-serif">
                  <LogOut className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">Log Out</span>
                </Button>
              </a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
