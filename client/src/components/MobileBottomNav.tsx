import { Link, useLocation } from "wouter";
import { Scroll, GraduationCap, Layers, BarChart3, Home, PenLine } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

export default function MobileBottomNav() {
  const [location] = useLocation();
  const { isAuthenticated, canAccess } = useAuth();

  if (!canAccess) return null;

  const hiddenRoutes = ["/", "/login", "/upgrade", "/checkout/success", "/checkout/cancel"];
  if (hiddenRoutes.includes(location)) return null;

  const navItems = [
    { href: "/garden", label: "Garden", icon: Scroll },
    { href: "/flashcards", label: "Cards", icon: Layers },
    { href: "/quiz", label: "Quiz", icon: GraduationCap },
    { href: "/blog", label: "Blog", icon: PenLine },
    ...(isAuthenticated ? [{ href: "/progress", label: "Progress", icon: BarChart3 }] : []),
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-paper/95 backdrop-blur-sm border-t border-stone-300 md:hidden safe-area-inset-bottom" data-testid="mobile-bottom-nav">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 py-2 px-4 rounded-lg transition-all min-w-[64px] min-h-[48px]",
                isActive
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground active:bg-stone-200"
              )}
              data-testid={`mobile-nav-${item.label.toLowerCase()}`}
            >
              <Icon className={cn("w-5 h-5", isActive && "text-primary")} />
              <span className={cn("text-xs font-serif", isActive && "font-semibold")}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
