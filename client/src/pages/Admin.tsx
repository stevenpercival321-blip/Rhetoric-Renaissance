import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, X, Quote, Clock, Loader2, AlertCircle, Users, Crown } from "lucide-react";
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

interface UserRecord {
  id: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  username: string | null;
  isPremium: number | null;
  emailReminders: number | null;
  createdAt: string | null;
}

export default function Admin() {
  const { user, isAdmin } = useAuth();
  const queryClient = useQueryClient();

  const { data: suggestions, isLoading: suggestionsLoading, error: suggestionsError } = useQuery({
    queryKey: ["admin-quote-suggestions"],
    queryFn: async () => {
      const res = await fetch("/api/admin/quote-suggestions");
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to fetch suggestions");
      }
      return res.json() as Promise<QuoteSuggestion[]>;
    },
    enabled: isAdmin,
  });

  const { data: allUsers, isLoading: usersLoading } = useQuery({
    queryKey: ["admin-users"],
    queryFn: async () => {
      const res = await fetch("/api/admin/users");
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to fetch users");
      }
      return res.json() as Promise<UserRecord[]>;
    },
    enabled: isAdmin,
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

  if (!isAdmin) {
    return (
      <div className="max-w-3xl mx-auto text-center py-20 space-y-4">
        <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
        <h1 className="text-2xl font-serif font-bold text-primary">Admin Access Required</h1>
        <p className="text-muted-foreground font-serif">
          This section is only available to site administrators.
        </p>
        <Link href="/">
          <Button className="mt-4">Return Home</Button>
        </Link>
      </div>
    );
  }

  const isLoading = suggestionsLoading || usersLoading;

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-12 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (suggestionsError) {
    return (
      <div className="max-w-3xl mx-auto text-center py-20 space-y-4">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
        <h1 className="text-2xl font-serif font-bold text-primary">Error Loading Data</h1>
        <p className="text-muted-foreground font-serif">
          {suggestionsError.message}
        </p>
      </div>
    );
  }

  const pendingSuggestions = suggestions?.filter(s => s.status === "pending") || [];
  const approvedSuggestions = suggestions?.filter(s => s.status === "approved") || [];
  const rejectedSuggestions = suggestions?.filter(s => s.status === "rejected") || [];
  
  const premiumUsers = allUsers?.filter(u => u.isPremium === 1) || [];
  const freeUsers = allUsers?.filter(u => u.isPremium !== 1) || [];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-serif font-bold text-primary">Admin Dashboard</h1>
        <p className="text-muted-foreground font-serif">
          Manage users and review content submissions.
        </p>
      </div>

      <Tabs defaultValue="users">
        <TabsList className="mb-6">
          <TabsTrigger value="users" className="font-serif">
            <Users className="w-4 h-4 mr-2" />
            Users ({allUsers?.length || 0})
          </TabsTrigger>
          <TabsTrigger value="quotes" className="font-serif">
            <Quote className="w-4 h-4 mr-2" />
            Quotes ({pendingSuggestions.length} pending)
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="py-4 text-center">
                <div className="text-3xl font-bold text-primary">{allUsers?.length || 0}</div>
                <p className="text-sm text-muted-foreground font-serif">Total Users</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="py-4 text-center">
                <div className="text-3xl font-bold text-amber-600">{premiumUsers.length}</div>
                <p className="text-sm text-muted-foreground font-serif">Premium</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-lg">All Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {allUsers?.map(u => (
                  <div key={u.id} className="flex items-center justify-between py-2 px-3 bg-stone-50 rounded border text-sm">
                    <div className="flex items-center gap-3">
                      {u.isPremium === 1 && <Crown className="w-4 h-4 text-amber-500" />}
                      <span className="font-medium">{u.email || 'No email'}</span>
                    </div>
                    <div className="flex items-center gap-3 text-muted-foreground text-xs">
                      <span>{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'Unknown'}</span>
                      <Badge variant="outline" className={u.isPremium === 1 ? 'bg-amber-50 text-amber-700' : ''}>
                        {u.isPremium === 1 ? 'Premium' : 'Free'}
                      </Badge>
                    </div>
                  </div>
                ))}
                {(!allUsers || allUsers.length === 0) && (
                  <p className="text-center text-muted-foreground py-8">No users yet</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quotes" className="space-y-6">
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
