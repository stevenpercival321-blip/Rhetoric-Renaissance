import { storage } from "./storage";
import { sendReportAlertEmail } from "./emailService";

const REPORT_THRESHOLD = 3;
const ADMIN_EMAIL = process.env.ADMIN_ALERT_EMAIL || "admin@example.com";

interface ReportSummary {
  figureId: string;
  figureName: string;
  totalReports: number;
  wrongAnswerCount: number;
  unclearDefinitionCount: number;
  badExampleCount: number;
  otherCount: number;
  sampleComments: string[];
  firstReportAt: Date | null;
  lastReportAt: Date | null;
  dominantIssue: string;
}

function getDominantIssue(summary: ReportSummary): string {
  const counts = [
    { type: "wrong_answer", count: summary.wrongAnswerCount, label: "Wrong answer marked correct" },
    { type: "unclear_definition", count: summary.unclearDefinitionCount, label: "Unclear definition" },
    { type: "bad_example", count: summary.badExampleCount, label: "Bad example" },
    { type: "other", count: summary.otherCount, label: "Other issues" },
  ];
  const sorted = counts.sort((a, b) => b.count - a.count);
  return sorted[0].count > 0 ? sorted[0].label : "General concerns";
}

export async function analyzeReportsForFigure(figureId: string, figureName: string): Promise<ReportSummary | null> {
  const reports = await storage.getReportsByFigureId(figureId);
  
  if (reports.length === 0) return null;
  
  const summary: ReportSummary = {
    figureId,
    figureName,
    totalReports: reports.length,
    wrongAnswerCount: reports.filter(r => r.reportType === "wrong_answer").length,
    unclearDefinitionCount: reports.filter(r => r.reportType === "unclear_definition").length,
    badExampleCount: reports.filter(r => r.reportType === "bad_example").length,
    otherCount: reports.filter(r => r.reportType === "other").length,
    sampleComments: reports
      .filter(r => r.comment)
      .map(r => r.comment!)
      .slice(0, 3),
    firstReportAt: reports.length > 0 ? reports[reports.length - 1].createdAt : null,
    lastReportAt: reports.length > 0 ? reports[0].createdAt : null,
    dominantIssue: "",
  };
  
  summary.dominantIssue = getDominantIssue(summary);
  
  return summary;
}

export async function processNewReport(figureId: string, figureName: string): Promise<void> {
  const summary = await analyzeReportsForFigure(figureId, figureName);
  
  if (!summary) return;
  
  const existing = await storage.getFigureReportInsights();
  const existingInsight = existing.find(i => i.figureId === figureId);
  
  const insight = await storage.upsertFigureReportInsight({
    figureId: summary.figureId,
    figureName: summary.figureName,
    totalReports: summary.totalReports,
    wrongAnswerCount: summary.wrongAnswerCount,
    unclearDefinitionCount: summary.unclearDefinitionCount,
    badExampleCount: summary.badExampleCount,
    otherCount: summary.otherCount,
    sampleComments: JSON.stringify(summary.sampleComments),
    firstReportAt: summary.firstReportAt,
    lastReportAt: summary.lastReportAt,
  });
  
  const crossedThreshold = summary.totalReports >= REPORT_THRESHOLD;
  const wasNotNotified = !existingInsight?.lastNotifiedAt;
  const previouslyBelowThreshold = !existingInsight || (existingInsight.totalReports < REPORT_THRESHOLD);
  
  if (crossedThreshold && (wasNotNotified || previouslyBelowThreshold)) {
    try {
      await sendReportAlertEmail({
        to: ADMIN_EMAIL,
        figureName: summary.figureName,
        figureId: summary.figureId,
        totalReports: summary.totalReports,
        dominantIssue: summary.dominantIssue,
        sampleComments: summary.sampleComments,
      });
      
      await storage.updateInsightNotifiedAt(figureId);
      console.log(`[Report Analysis] Sent alert for figure: ${figureName} (${summary.totalReports} reports)`);
    } catch (error) {
      console.error(`[Report Analysis] Failed to send alert email:`, error);
    }
  }
}

export async function runFullAnalysis(): Promise<{ analyzed: number; flagged: number }> {
  const allReports = await storage.getFigureReports();
  
  const figureMap = new Map<string, { id: string; name: string }>();
  for (const report of allReports) {
    if (!figureMap.has(report.figureId)) {
      figureMap.set(report.figureId, { id: report.figureId, name: report.figureName });
    }
  }
  
  let flagged = 0;
  
  const figureEntries = Array.from(figureMap.entries());
  for (const [figureId, { name }] of figureEntries) {
    const summary = await analyzeReportsForFigure(figureId, name);
    if (summary && summary.totalReports >= REPORT_THRESHOLD) {
      flagged++;
    }
    
    if (summary) {
      await storage.upsertFigureReportInsight({
        figureId: summary.figureId,
        figureName: summary.figureName,
        totalReports: summary.totalReports,
        wrongAnswerCount: summary.wrongAnswerCount,
        unclearDefinitionCount: summary.unclearDefinitionCount,
        badExampleCount: summary.badExampleCount,
        otherCount: summary.otherCount,
        sampleComments: JSON.stringify(summary.sampleComments),
        firstReportAt: summary.firstReportAt,
        lastReportAt: summary.lastReportAt,
      });
    }
  }
  
  return { analyzed: figureMap.size, flagged };
}
