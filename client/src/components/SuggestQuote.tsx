import { useState } from "react";
import { Plus, Check, Loader2, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

const TARGET_EXAMPLES_PER_FIGURE = 30;

interface SuggestQuoteProps {
  figureId: string;
  figureName: string;
  className?: string;
}

export default function SuggestQuote({ figureId, figureName, className }: SuggestQuoteProps) {
  const [open, setOpen] = useState(false);
  const [quoteText, setQuoteText] = useState("");
  const [quoteSource, setQuoteSource] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const queryClient = useQueryClient();

  const { data: examplesData, isLoading: loadingExamples } = useQuery({
    queryKey: ["figure-examples", figureId],
    queryFn: async () => {
      const res = await fetch(`/api/figures/${figureId}/examples`);
      if (!res.ok) throw new Error("Failed to fetch examples");
      return res.json() as Promise<{
        figureId: string;
        approvedCount: number;
        targetCount: number;
        canSuggest: boolean;
      }>;
    },
  });

  const submitMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch(`/api/figures/${figureId}/examples/suggest`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          figureName,
          quoteText,
          quoteSource,
        }),
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Please sign in to suggest quotes");
        }
        const error = await response.json();
        throw new Error(error.message || "Failed to submit suggestion");
      }

      return response.json();
    },
    onSuccess: () => {
      toast.success("Thank you! Your quote suggestion has been submitted for review.");
      setQuoteText("");
      setQuoteSource("");
      setOpen(false);
      setSubmitted(true);
      queryClient.invalidateQueries({ queryKey: ["figure-examples", figureId] });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quoteText.length < 10) {
      toast.error("Quote must be at least 10 characters");
      return;
    }
    if (quoteSource.length < 3) {
      toast.error("Please provide a source");
      return;
    }
    submitMutation.mutate();
  };

  if (loadingExamples) {
    return null;
  }

  if (!examplesData?.canSuggest) {
    return null;
  }

  const slotsRemaining = TARGET_EXAMPLES_PER_FIGURE - (examplesData?.approvedCount || 0);

  if (submitted) {
    return (
      <Button
        variant="outline"
        size="sm"
        disabled
        className={className}
        data-testid="button-suggestion-submitted"
      >
        <Check className="w-4 h-4 mr-1 text-emerald-600" />
        <span className="text-emerald-600">Suggestion Sent</span>
      </Button>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={className}
          data-testid="button-suggest-quote"
        >
          <Plus className="w-4 h-4 mr-1" />
          Suggest a Quote
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="font-serif flex items-center gap-2">
            <Quote className="w-5 h-5 text-primary" />
            Suggest an Example for {figureName}
          </DialogTitle>
          <DialogDescription className="font-serif">
            Help enrich our collection! Submit a quote that exemplifies {figureName.toLowerCase()}.
            <span className="block mt-1 text-xs text-muted-foreground">
              {slotsRemaining} more example{slotsRemaining !== 1 ? "s" : ""} needed for this figure.
            </span>
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-sm font-serif text-amber-800">
              <p className="font-medium mb-1">Copyright guidance:</p>
              <p className="text-xs leading-relaxed">
                Please use quotes from public domain works (Shakespeare, Dickens, the Bible, works published before 1928) 
                or short excerpts (1-2 sentences) with proper attribution for educational fair use.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="quoteText" className="font-serif">
                Quote Text
              </Label>
              <Textarea
                id="quoteText"
                placeholder="Enter the quote that demonstrates this figure..."
                value={quoteText}
                onChange={(e) => setQuoteText(e.target.value)}
                className="min-h-[100px] font-serif"
                maxLength={500}
                data-testid="input-quote-text"
              />
              <p className="text-xs text-muted-foreground text-right">
                {quoteText.length}/500 characters
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="quoteSource" className="font-serif">
                Source
              </Label>
              <Input
                id="quoteSource"
                placeholder="e.g., Shakespeare, Hamlet (1600)"
                value={quoteSource}
                onChange={(e) => setQuoteSource(e.target.value)}
                className="font-serif"
                maxLength={200}
                data-testid="input-quote-source"
              />
              <p className="text-xs text-muted-foreground">
                Include author, work, and year if known
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              data-testid="button-cancel-suggestion"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitMutation.isPending || quoteText.length < 10 || quoteSource.length < 3}
              data-testid="button-submit-suggestion"
            >
              {submitMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Submit Suggestion
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
