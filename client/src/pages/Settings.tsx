import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Bell, Mail, User, Crown, Swords, Lock, Check, CreditCard, ExternalLink, RefreshCw, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import type { User as UserType } from "@shared/schema";

interface SubscriptionStatus {
  hasSubscription: boolean;
  subscription: {
    status: string;
    currentPeriodEnd: number;
    cancelAtPeriodEnd: boolean;
  } | null;
}

interface RefundEligibility {
  eligible: boolean;
  reason?: string;
  daysRemaining?: number;
}

export default function Settings() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [username, setUsername] = useState("");
  const [isEditingUsername, setIsEditingUsername] = useState(false);
  const [showRefundConfirm, setShowRefundConfirm] = useState(false);
  const [refundReason, setRefundReason] = useState("");
  
  const { data: user, isLoading } = useQuery<UserType>({
    queryKey: ["/api/auth/user"],
  });

  const { data: subscriptionData } = useQuery<SubscriptionStatus>({
    queryKey: ["/api/subscription-status"],
    enabled: !!user?.isPremium,
  });

  const { data: refundEligibility } = useQuery<RefundEligibility>({
    queryKey: ["/api/refund/eligibility"],
    enabled: !!user?.isPremium,
  });

  const billingPortalMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/billing-portal", {
        method: "POST",
        credentials: "include",
      });
      if (!response.ok) throw new Error("Failed to open billing portal");
      return response.json();
    },
    onSuccess: (data) => {
      window.location.href = data.url;
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to open billing portal. Please try again.",
        variant: "destructive",
      });
    },
  });

  const usernameMutation = useMutation({
    mutationFn: async (newUsername: string) => {
      const response = await fetch("/api/users/username", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: newUsername }),
        credentials: "include",
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to update username");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      setIsEditingUsername(false);
      toast({
        title: "Username updated",
        description: "Your username has been saved. Friends can now challenge you!",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to update username. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleUsernameSubmit = () => {
    if (username.trim()) {
      usernameMutation.mutate(username.trim());
    }
  };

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

  const refundMutation = useMutation({
    mutationFn: async (reason: string | null) => {
      const response = await fetch("/api/refund/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason }),
        credentials: "include",
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Failed to submit refund request");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/refund/eligibility"] });
      setShowRefundConfirm(false);
      setRefundReason("");
      toast({
        title: "Refund request submitted",
        description: "We'll process your refund within 3 business days. You'll receive an email confirmation.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit refund request. Please try again.",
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

      {user?.isPremium && (
        <Card>
          <CardHeader>
            <CardTitle className="font-serif flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Subscription
            </CardTitle>
            <CardDescription>Manage your Scholar's License subscription</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <Label className="text-sm font-medium">Status</Label>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Crown className="w-4 h-4 text-amber-500" />
                  {subscriptionData?.hasSubscription ? (
                    subscriptionData.subscription?.cancelAtPeriodEnd ? (
                      <span>
                        Cancelling on {new Date(subscriptionData.subscription.currentPeriodEnd * 1000).toLocaleDateString()}
                      </span>
                    ) : (
                      <span>
                        Active (renews {new Date(subscriptionData.subscription!.currentPeriodEnd * 1000).toLocaleDateString()})
                      </span>
                    )
                  ) : (
                    "Lifetime Access"
                  )}
                </p>
              </div>
            </div>
            {subscriptionData?.hasSubscription && (
              <div className="pt-2 space-y-3">
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => billingPortalMutation.mutate()}
                    disabled={billingPortalMutation.isPending}
                    className="font-serif"
                    data-testid="button-manage-subscription"
                  >
                    {billingPortalMutation.isPending ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mr-2" />
                    ) : (
                      <ExternalLink className="w-4 h-4 mr-2" />
                    )}
                    Manage Billing
                  </Button>
                  <Link href="/cancel-subscription">
                    <Button
                      variant="ghost"
                      className="font-serif text-muted-foreground"
                      data-testid="button-cancel-subscription"
                    >
                      Cancel Subscription
                    </Button>
                  </Link>
                </div>
                <p className="text-xs text-muted-foreground">
                  Update payment method or view invoices
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {user?.isPremium && refundEligibility?.eligible && (
        <Card className="border-amber-200 bg-amber-50/50">
          <CardHeader>
            <CardTitle className="font-serif flex items-center gap-2">
              <Shield className="w-5 h-5 text-amber-600" />
              Money-Back Guarantee
            </CardTitle>
            <CardDescription>
              You have {refundEligibility.daysRemaining} day{refundEligibility.daysRemaining !== 1 ? 's' : ''} remaining in your 14-day guarantee period
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!showRefundConfirm ? (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Not satisfied with your purchase? Request a full refund within 14 days, no questions asked.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setShowRefundConfirm(true)}
                  className="font-serif border-amber-300 text-amber-700 hover:bg-amber-100"
                  data-testid="button-show-refund"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Request Refund
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  We're sorry to see you go! If you'd like to share why, it helps us improve.
                </p>
                <Textarea
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  placeholder="Optional: Tell us why you're requesting a refund..."
                  className="min-h-[80px]"
                  data-testid="input-refund-reason"
                />
                <div className="flex gap-3">
                  <Button
                    variant="destructive"
                    onClick={() => refundMutation.mutate(refundReason || null)}
                    disabled={refundMutation.isPending}
                    className="font-serif"
                    data-testid="button-confirm-refund"
                  >
                    {refundMutation.isPending ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    ) : null}
                    Confirm Refund Request
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setShowRefundConfirm(false);
                      setRefundReason("");
                    }}
                    disabled={refundMutation.isPending}
                    data-testid="button-cancel-refund"
                  >
                    Cancel
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Your premium access will be revoked once the refund is processed (within 3 business days).
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="font-serif flex items-center gap-2">
            <Swords className="w-5 h-5" />
            Challenge a Friend
          </CardTitle>
          <CardDescription>Set a username so friends can challenge you to rhetorical duels</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {user?.isPremium ? (
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Your Username</Label>
                {user?.username && !isEditingUsername ? (
                  <div className="flex items-center gap-2 mt-2">
                    <p className="text-lg font-serif text-primary">@{user.username}</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setUsername(user.username || "");
                        setIsEditingUsername(true);
                      }}
                      data-testid="button-edit-username"
                    >
                      Edit
                    </Button>
                  </div>
                ) : (
                  <div className="flex gap-2 mt-2">
                    <Input
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Enter username"
                      className="max-w-xs"
                      maxLength={20}
                      data-testid="input-username"
                    />
                    <Button
                      onClick={handleUsernameSubmit}
                      disabled={usernameMutation.isPending || !username.trim()}
                      data-testid="button-save-username"
                    >
                      {usernameMutation.isPending ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                      ) : (
                        <Check className="w-4 h-4" />
                      )}
                    </Button>
                    {isEditingUsername && (
                      <Button
                        variant="ghost"
                        onClick={() => setIsEditingUsername(false)}
                        data-testid="button-cancel-username"
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                )}
                <p className="text-xs text-muted-foreground mt-1">
                  3-20 characters, letters, numbers, and underscores only
                </p>
              </div>
              {user?.username && (
                <div className="pt-2">
                  <Link href="/challenge">
                    <Button className="font-serif" data-testid="button-go-to-challenges">
                      <Swords className="w-4 h-4 mr-2" />
                      View My Challenges
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-4 py-2">
              <Lock className="w-8 h-8 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">
                  Challenge mode is available for premium members only.
                </p>
                <Link href="/upgrade">
                  <Button variant="link" className="p-0 h-auto text-primary" data-testid="link-upgrade-challenges">
                    Upgrade to Scholar's License
                  </Button>
                </Link>
              </div>
            </div>
          )}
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
