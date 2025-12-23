import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ArrowLeft, Heart, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

const cancellationReasons = [
  { value: "too_expensive", label: "It's too expensive for me right now" },
  { value: "not_using", label: "I'm not using it enough" },
  { value: "found_alternative", label: "I found another resource" },
  { value: "completed_learning", label: "I've learned what I needed" },
  { value: "technical_issues", label: "I experienced technical issues" },
  { value: "other", label: "Other reason" },
];

export default function CancelSubscription() {
  const { toast } = useToast();
  const [reason, setReason] = useState("");
  const [feedback, setFeedback] = useState("");
  const [showFarewell, setShowFarewell] = useState(false);

  const billingPortalMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch("/api/billing-portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason, feedback }),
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

  const handleProceed = () => {
    setShowFarewell(true);
  };

  const handleContinueToStripe = () => {
    billingPortalMutation.mutate();
  };

  if (showFarewell) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <Card className="max-w-lg w-full">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center">
              <Heart className="w-8 h-8 text-amber-600" />
            </div>
            <CardTitle className="font-serif text-2xl text-amber-900">
              Thank You for Being a Scholar
            </CardTitle>
            <CardDescription className="text-base mt-2">
              We're grateful you chose to learn with us
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center space-y-4 text-amber-800">
              <p>
                It's been a pleasure having you in our Garden of Eloquence. 
                Your journey through the art of rhetoric has been an honour to support.
              </p>
              <p className="italic font-serif">
                "The doors of wisdom are never shut." — Benjamin Franklin
              </p>
              <p>
                Should you ever wish to return, your progress will be waiting. 
                The figures you've mastered aren't going anywhere.
              </p>
            </div>
            
            <div className="flex flex-col gap-3 pt-4">
              <Button
                onClick={handleContinueToStripe}
                disabled={billingPortalMutation.isPending}
                variant="outline"
                className="w-full font-serif"
                data-testid="button-proceed-to-stripe"
              >
                {billingPortalMutation.isPending ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mr-2" />
                ) : (
                  <ExternalLink className="w-4 h-4 mr-2" />
                )}
                Continue to Billing Portal
              </Button>
              
              <Link href="/settings">
                <Button
                  variant="default"
                  className="w-full font-serif bg-amber-600 hover:bg-amber-700"
                  data-testid="button-stay"
                >
                  Actually, I'll Stay!
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/settings">
          <Button variant="ghost" size="icon" data-testid="button-back">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-serif font-bold text-primary">
            We're Sorry to See You Go
          </h1>
          <p className="text-muted-foreground">
            Before you leave, we'd love to hear your thoughts
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-lg">
            What made you decide to cancel?
          </CardTitle>
          <CardDescription>
            Your feedback helps us improve (optional)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <RadioGroup value={reason} onValueChange={setReason}>
            {cancellationReasons.map((r) => (
              <div key={r.value} className="flex items-center space-x-3">
                <RadioGroupItem
                  value={r.value}
                  id={r.value}
                  data-testid={`radio-reason-${r.value}`}
                />
                <Label htmlFor={r.value} className="cursor-pointer">
                  {r.label}
                </Label>
              </div>
            ))}
          </RadioGroup>

          <div className="space-y-2">
            <Label htmlFor="feedback">
              Anything else you'd like to share?
            </Label>
            <Textarea
              id="feedback"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Your feedback is valuable to us..."
              className="min-h-[100px]"
              data-testid="textarea-feedback"
            />
          </div>

          <div className="flex flex-col gap-3 pt-4">
            <Button
              onClick={handleProceed}
              variant="outline"
              className="w-full font-serif"
              data-testid="button-proceed"
            >
              Continue with Cancellation
            </Button>
            
            <Link href="/settings">
              <Button
                variant="default"
                className="w-full font-serif bg-amber-600 hover:bg-amber-700"
                data-testid="button-keep-subscription"
              >
                Keep My Subscription
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
