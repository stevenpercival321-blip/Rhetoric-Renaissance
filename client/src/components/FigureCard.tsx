import React from "react";
import { motion } from "framer-motion";
import { Figure } from "@shared/figures";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Quote } from "lucide-react";

interface FigureCardProps {
  figure: Figure;
  index: number;
}

export default function FigureCard({ figure, index }: FigureCardProps) {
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
        </CardContent>
      </Card>
    </motion.div>
  );
}
