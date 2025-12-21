import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, X, Quote, Clock, Loader2, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { Link } from "wouter";

interface QuoteSuggestion {
  id: string;
  figureId: string;
  figureName: string;
  quoteText: string;
  quoteSource: string;
  submitterId: string | null;
  submitterEmail: string | null;
  status: string;
  moderatorNotes: string | null;
  reviewedAt: string | null;
  createdAt: string;
}

export default function Admin() {
  const { user, isPremium } = useAuth();
  const queryClient = useQueryClient();

  const { data: suggestions, isLoading, error } = useQuery({
    queryKey: ["admin-quote-suggestions"],
    queryFn: async () => {
      const res = await fetch("/api/admin/quote-suggestions");
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to fetch suggestions");
      }
      return res.json() as Promise<QuoteSuggestion[]>;
    },
    enabled: isPremium,
  });

  const approveMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/quote-suggestions/${id}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to approve");
      }
      return res.json();
    },
    onSuccess: () => {
      toast.success("Quote approved and added to examples!");
      queryClient.invalidateQueries({ queryKey: ["admin-quote-suggestions"] });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/quote-suggestions/${id}/reject`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes: "Rejected by moderator" }),
      });
      if (!res.ok) throw new Error("Failed to reject");
      return res.json();
    },
    onSuccess: () => {
      toast.success("Quote rejected");
      queryClient.invalidateQueries({ queryKey: ["admin-quote-suggestions"] });
    },
    onError: () => {
      toast.error("Failed to reject quote");
    },
  });

  if (!isPremium) {
    return (
      <div className="max-w-3xl mx-auto text-center py-20 space-y-4">
        <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
        <h1 className="text-2xl font-serif font-bold text-primary">Admin Access Required</h1>
        <p className="text-muted-foreground font-serif">
          This section is only available to premium members.
        </p>
        <Link href="/upgrade">
          <Button className="mt-4">Upgrade to Premium</Button>
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-12 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto text-center py-20 space-y-4">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
        <h1 className="text-2xl font-serif font-bold text-primary">Error Loading Suggestions</h1>
        <p className="text-muted-foreground font-serif">
          {error.message}
        </p>
      </div>
    );
  }

  const pendingSuggestions = suggestions?.filter(s => s.status === "pending") || [];
  const approvedSuggestions = suggestions?.filter(s => s.status === "approved") || [];
  const rejectedSuggestions = suggestions?.filter(s => s.status === "rejected") || [];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-serif font-bold text-primary">Quote Suggestions</h1>
        <p className="text-muted-foreground font-serif">
          Review and approve user-submitted quotes for rhetorical figures.
        </p>
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending" className="font-serif">
            Pending ({pendingSuggestions.length})
          </TabsTrigger>
          <TabsTrigger value="approved" className="font-serif">
            Approved ({approvedSuggestions.length})
          </TabsTrigger>
          <TabsTrigger value="rejected" className="font-serif">
            Rejected ({rejectedSuggestions.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingSuggestions.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="py-12 text-center">
                <Clock className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground font-serif">No pending suggestions</p>
              </CardContent>
            </Card>
          ) : (
            pendingSuggestions.map(suggestion => (
              <SuggestionCard
                key={suggestion.id}
                suggestion={suggestion}
                onApprove={() => approveMutation.mutate(suggestion.id)}
                onReject={() => rejectMutation.mutate(suggestion.id)}
                isApproving={approveMutation.isPending}
                isRejecting={rejectMutation.isPending}
                showActions
              />
            ))
          )}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4">
          {approvedSuggestions.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="py-12 text-center">
                <Check className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground font-serif">No approved suggestions yet</p>
              </CardContent>
            </Card>
          ) : (
            approvedSuggestions.map(suggestion => (
              <SuggestionCard key={suggestion.id} suggestion={suggestion} />
            ))
          )}
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          {rejectedSuggestions.length === 0 ? (
            <Card className="border-dashed">
              <CardContent className="py-12 text-center">
                <X className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground font-serif">No rejected suggestions</p>
              </CardContent>
            </Card>
          ) : (
            rejectedSuggestions.map(suggestion => (
              <SuggestionCard key={suggestion.id} suggestion={suggestion} />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

interface SuggestionCardProps {
  suggestion: QuoteSuggestion;
  onApprove?: () => void;
  onReject?: () => void;
  isApproving?: boolean;
  isRejecting?: boolean;
  showActions?: boolean;
}

function SuggestionCard({ suggestion, onApprove, onReject, isApproving, isRejecting, showActions }: SuggestionCardProps) {
  const statusColors = {
    pending: "bg-amber-100 text-amber-700",
    approved: "bg-emerald-100 text-emerald-700",
    rejected: "bg-red-100 text-red-700",
  };

  return (
    <Card data-testid={`suggestion-card-${suggestion.id}`}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <Link href={`/figure/${suggestion.figureId}`}>
            <CardTitle className="text-lg font-serif hover:text-primary cursor-pointer">
              {suggestion.figureName}
            </CardTitle>
          </Link>
          <Badge className={statusColors[suggestion.status as keyof typeof statusColors] || "bg-gray-100"}>
            {suggestion.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-3">
          <Quote className="w-5 h-5 text-primary/30 flex-shrink-0 mt-1" />
          <div>
            <blockquote className="text-stone-700 font-serif italic">
              "{suggestion.quoteText}"
            </blockquote>
            <p className="text-sm text-muted-foreground mt-1 font-serif">
              — {suggestion.quoteSource}
            </p>
          </div>
        </div>
        
        <div className="text-xs text-muted-foreground space-y-1">
          <p>Submitted: {new Date(suggestion.createdAt).toLocaleDateString()}</p>
          {suggestion.submitterEmail && <p>By: {suggestion.submitterEmail}</p>}
        </div>

        {showActions && (
          <div className="flex gap-2 pt-2 border-t">
            <Button
              size="sm"
              onClick={onApprove}
              disabled={isApproving || isRejecting}
              className="bg-emerald-600 hover:bg-emerald-700"
              data-testid={`button-approve-${suggestion.id}`}
            >
              {isApproving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <Check className="w-4 h-4 mr-1" />
                  Approve
                </>
              )}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={onReject}
              disabled={isApproving || isRejecting}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
              data-testid={`button-reject-${suggestion.id}`}
            >
              {isRejecting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <X className="w-4 h-4 mr-1" />
                  Reject
                </>
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
