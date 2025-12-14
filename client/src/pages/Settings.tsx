import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Bell, Mail, User, Crown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { User as UserType } from "@shared/schema";

export default function Settings() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data: user, isLoading } = useQuery<UserType>({
    queryKey: ["/api/auth/user"],
  });

  const emailRemindersMutation = useMutation({
    mutationFn: async (enabled: boolean) => {
      const response = await fetch("/api/settings/email-reminders", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled }),
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to update settings");
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: data.emailReminders ? "Email reminders enabled" : "Email reminders disabled",
        description: data.emailReminders 
          ? "You'll receive reminders when figures are due for review."
          : "You won't receive email reminders anymore.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update email settings. Please try again.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const emailRemindersEnabled = user?.emailReminders === 1;

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <div className="border-b border-stone-300 pb-6">
        <h1 className="text-4xl font-serif font-bold text-primary mb-2">Settings</h1>
        <p className="text-muted-foreground font-serif">Manage your account preferences</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif flex items-center gap-2">
            <User className="w-5 h-5" />
            Account
          </CardTitle>
          <CardDescription>Your account information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div>
              <Label className="text-sm font-medium">Email</Label>
              <p className="text-sm text-muted-foreground">{user?.email || "Not set"}</p>
            </div>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <Label className="text-sm font-medium">Membership</Label>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                {user?.isPremium ? (
                  <>
                    <Crown className="w-4 h-4 text-amber-500" />
                    Scholar (Premium)
                  </>
                ) : (
                  "Free Tier"
                )}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
          </CardTitle>
          <CardDescription>Configure how you want to be notified</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div className="space-y-0.5">
              <Label htmlFor="email-reminders" className="text-sm font-medium flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Reminders
              </Label>
              <p className="text-sm text-muted-foreground">
                Receive email reminders when you have figures due for spaced repetition review
              </p>
            </div>
            <Switch
              id="email-reminders"
              checked={emailRemindersEnabled}
              onCheckedChange={(checked) => emailRemindersMutation.mutate(checked)}
              disabled={emailRemindersMutation.isPending}
              data-testid="switch-email-reminders"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
