import React from "react";
import { motion } from "framer-motion";
import { Figure } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Quote, Lock, Crown } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "wouter";

interface FigureCardProps {
  figure: Figure;
  index: number;
}

export default function FigureCard({ figure, index }: FigureCardProps) {
  const { isPremium } = useAuth();
  const hasAdditionalExamples = figure.additionalExamples && figure.additionalExamples.length > 0;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Card className="h-full bg-card/50 border-stone-300 shadow-sm hover:shadow-md transition-all duration-300 hover:border-primary/30 group overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-primary/0 group-hover:bg-primary/50 transition-all duration-300" />
        
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start mb-2">
            <Badge variant="outline" className="font-serif text-xs bg-paper border-stone-400 text-stone-600">
              {figure.category}
            </Badge>
            <div className="flex gap-1.5">
              {figure.examLevel && (
                <Badge 
                  variant="secondary" 
                  className={`font-serif text-xs ${
                    figure.examLevel === 'GCSE Core' ? 'bg-green-100 text-green-800 border-green-200' :
                    figure.examLevel === 'GCSE Higher' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                    figure.examLevel === 'A-Level' ? 'bg-purple-100 text-purple-800 border-purple-200' :
                    'bg-stone-100 text-stone-600 border-stone-200'
                  }`}
                >
                  {figure.examLevel}
                </Badge>
              )}
              <Badge 
                variant="secondary" 
                className={`font-serif text-xs ${
                  figure.difficulty === 'Master' ? 'bg-amber-100 text-amber-800 border-amber-200' :
                  figure.difficulty === 'Scholar' ? 'bg-stone-200 text-stone-700 border-stone-300' :
                  'bg-emerald-100 text-emerald-800 border-emerald-200'
                }`}
              >
                {figure.difficulty}
              </Badge>
            </div>
          </div>
          <CardTitle className="font-serif text-2xl text-primary group-hover:text-primary/80 transition-colors">
            {figure.name}
          </CardTitle>
          <CardDescription className="font-mono text-xs italic text-muted-foreground mt-1">
            {figure.pronunciation} • {figure.etymology}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <div className="text-sm leading-relaxed text-stone-800">
            {figure.definition}
          </div>
          
          <div className="relative mt-4 pt-4 border-t border-stone-200/50">
            <Quote className="absolute -top-2 left-0 w-4 h-4 text-primary/20 fill-current" />
            <blockquote className="pl-6 italic font-serif text-lg text-stone-700">
              "{figure.example}"
            </blockquote>
            <p className="text-right text-xs text-muted-foreground mt-2 font-medium">
              — {figure.exampleSource}
            </p>
          </div>
          
          {hasAdditionalExamples && isPremium && (
            <div className="space-y-3 mt-4 pt-4 border-t border-stone-200/50">
              <p className="text-xs font-medium text-primary/70 uppercase tracking-wide flex items-center gap-1">
                <Crown className="w-3 h-3" /> Additional Examples
              </p>
              {figure.additionalExamples!.map((ex, i) => (
                <div key={i} className="relative pl-4 border-l-2 border-primary/20">
                  <blockquote className="italic font-serif text-sm text-stone-600">
                    "{ex.text}"
                  </blockquote>
                  <p className="text-right text-xs text-muted-foreground mt-1">
                    — {ex.source}
                  </p>
                </div>
              ))}
            </div>
          )}
          
          {hasAdditionalExamples && !isPremium && (
            <div className="mt-4 pt-4 border-t border-stone-200/50">
              <Link href="/upgrade">
                <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg cursor-pointer hover:bg-amber-100 transition-colors" data-testid="link-unlock-examples">
                  <Lock className="w-4 h-4 text-amber-600" />
                  <span className="text-sm text-amber-800">
                    <span className="font-medium">+{figure.additionalExamples!.length} more examples</span>
                    <span className="text-amber-600"> — Unlock with Scholar's License</span>
                  </span>
                </div>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
