import { useState } from "react";
import { Flag, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

type ReportType = "wrong_answer" | "unclear_definition" | "bad_example" | "other";

interface ReportFigureProps {
  figureId: string;
  figureName: string;
  variant?: "icon" | "text";
  className?: string;
}

const REPORT_OPTIONS: { type: ReportType; label: string }[] = [
  { type: "wrong_answer", label: "Wrong answer marked correct" },
  { type: "unclear_definition", label: "Definition is unclear" },
  { type: "bad_example", label: "Example doesn't fit" },
  { type: "other", label: "Other issue" },
];

export default function ReportFigure({ figureId, figureName, variant = "icon", className }: ReportFigureProps) {
  const [submitted, setSubmitted] = useState(false);

  const reportMutation = useMutation({
    mutationFn: async (reportType: ReportType) => {
      const response = await fetch("/api/figure-reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          figureId,
          figureName,
          reportType,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit report");
      }

      return response.json();
    },
    onSuccess: () => {
      setSubmitted(true);
      toast.success("Thank you, fellow scholar! Your report helps improve the Garden.");
    },
    onError: () => {
      toast.error("Could not submit report. Please try again.");
    },
  });

  const handleReport = (reportType: ReportType) => {
    reportMutation.mutate(reportType);
  };

  if (submitted) {
    return (
      <Button
        variant="ghost"
        size="sm"
        disabled
        className={className}
        data-testid="report-submitted"
      >
        <Check className="w-4 h-4 mr-1 text-emerald-600" />
        <span className="text-xs text-emerald-600">Reported</span>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={className}
          disabled={reportMutation.isPending}
          data-testid="button-report-figure"
        >
          {reportMutation.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <>
              <Flag className="w-4 h-4" />
              {variant === "text" && <span className="ml-1 text-xs">Report</span>}
            </>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
          Help improve the Garden
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {REPORT_OPTIONS.map((option) => (
          <DropdownMenuItem
            key={option.type}
            onClick={() => handleReport(option.type)}
            className="cursor-pointer"
            data-testid={`report-option-${option.type}`}
          >
            {option.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
