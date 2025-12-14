import React from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Scroll, Sparkles } from "lucide-react";
import FigureOfTheDay from "@/components/FigureOfTheDay";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-8 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="space-y-6"
      >
        <div className="inline-block p-4 rounded-full bg-primary/5 mb-4 border border-primary/10">
          <Sparkles className="w-8 h-8 text-primary" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight tracking-tight drop-shadow-sm">
          The Garden of <span className="text-primary italic">Eloquence</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground font-serif max-w-2xl mx-auto leading-relaxed">
          Master the ancient figures of speech used by Shakespeare and the great orators of the Renaissance.
        </p>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 mt-8"
      >
        <Link href="/garden">
          <Button size="lg" className="h-14 px-8 text-lg font-serif bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300">
            <Scroll className="mr-2 w-5 h-5" />
            Explore the Garden
          </Button>
        </Link>
        <Link href="/quiz">
          <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-serif border-primary/20 hover:bg-primary/5 text-foreground hover:border-primary/50 transition-all duration-300 bg-paper/50">
            Test Thy Wit
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12 p-6 bg-paper/60 border border-stone-300 rounded-lg max-w-2xl mx-auto"
      >
        <blockquote className="text-lg font-serif italic text-stone-700">
          "Balk logic with acquaintance that you have, And practice rhetoric in your common talk."
        </blockquote>
        <p className="text-sm text-muted-foreground mt-2 font-serif">— William Shakespeare, The Taming of the Shrew, Act 1, Scene 1</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-left w-full"
      >
        <div className="p-6 rounded-lg bg-card/40 border border-stone-200/50 backdrop-blur-sm">
          <h3 className="font-serif text-xl font-semibold mb-2 text-primary">Rhetoric</h3>
          <p className="text-stone-600">The art of persuasion. Learn how to move hearts and change minds through language.</p>
        </div>
        <div className="p-6 rounded-lg bg-card/40 border border-stone-200/50 backdrop-blur-sm">
          <h3 className="font-serif text-xl font-semibold mb-2 text-primary">Logic</h3>
          <p className="text-stone-600">The structure of thought. Construct arguments that are unbreakable and clear.</p>
        </div>
        <div className="p-6 rounded-lg bg-card/40 border border-stone-200/50 backdrop-blur-sm">
          <h3 className="font-serif text-xl font-semibold mb-2 text-primary">Poetics</h3>
          <p className="text-stone-600">The beauty of expression. Adorn your speech with flowers of eloquence.</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
        className="mt-12 w-full max-w-2xl mx-auto"
      >
        <FigureOfTheDay />
      </motion.div>
    </div>
  );
}
