import React, { useState } from "react";
import { figures, categories } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Search, ChevronRight, GraduationCap, SlidersHorizontal, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import ExpertTip from "@/components/ExpertTip";
import { cn } from "@/lib/utils";

const examFilters = ["All Levels", "GCSE", "A-Level"];

export default function Garden() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedExamLevel, setSelectedExamLevel] = useState("All Levels");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const filteredFigures = figures.filter((figure) => {
    const matchesCategory = selectedCategory === "All" || figure.category === selectedCategory;
    const matchesExamLevel = selectedExamLevel === "All Levels" || 
      (selectedExamLevel === "GCSE" && (figure.examLevel === "GCSE Core" || figure.examLevel === "GCSE Higher")) ||
      (selectedExamLevel === "A-Level" && figure.examLevel === "A-Level");
    const matchesSearch = figure.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          figure.definition.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesExamLevel && matchesSearch;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 border-b border-stone-300 pb-6">
        <div>
          <h2 className="text-4xl font-serif font-bold text-primary mb-2">The Garden</h2>
          <p className="text-muted-foreground font-serif">A compendium of rhetorical flowers to adorn your speech.</p>
        </div>
        
        <div className="flex w-full md:w-auto items-center gap-2 bg-paper border border-input rounded-md px-3 py-1 focus-within:ring-1 focus-within:ring-primary">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input 
            type="text"
            placeholder="Search figures..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none focus:outline-none text-sm w-full md:w-48 placeholder:text-muted-foreground/50"
            data-testid="input-search-figures"
          />
        </div>
      </div>

      <ExpertTip className="max-w-2xl" />

      {/* Mobile: Collapsible filters button */}
      <div className="md:hidden">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className="w-full font-serif flex items-center justify-center gap-2"
          data-testid="button-toggle-garden-filters"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {(selectedCategory !== "All" || selectedExamLevel !== "All Levels") && (
            <span className="bg-primary/20 text-primary text-xs px-1.5 py-0.5 rounded">Active</span>
          )}
          <ChevronDown className={cn("w-4 h-4 transition-transform", showFilters && "rotate-180")} />
        </Button>
      </div>

      {/* Filters - always visible on desktop, collapsible on mobile */}
      <div className={cn("space-y-4", !showFilters && "hidden md:block")}>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={`font-serif ${
                selectedCategory === category 
                  ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                  : "bg-transparent text-stone-600 border-stone-300 hover:bg-primary/5 hover:text-primary hover:border-primary/30"
              }`}
              data-testid={`button-category-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground font-serif flex items-center gap-1">
            <GraduationCap className="w-4 h-4" /> Exam Level:
          </span>
          {examFilters.map((level) => (
            <Button
              key={level}
              variant={selectedExamLevel === level ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedExamLevel(level)}
              className={`font-serif ${
                selectedExamLevel === level 
                  ? level === "GCSE" ? "bg-blue-600 text-white hover:bg-blue-700" :
                    level === "A-Level" ? "bg-purple-600 text-white hover:bg-purple-700" :
                    "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-transparent text-stone-600 border-stone-300 hover:bg-primary/5 hover:text-primary hover:border-primary/30"
              }`}
              data-testid={`button-exam-${level.toLowerCase().replace('-', '')}`}
            >
              {level}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFigures.length > 0 ? (
          filteredFigures.map((figure) => (
            <Link 
              key={figure.id} 
              href={`/figure/${figure.id}`}
              className="group block"
            >
              <article 
                className="p-4 border border-stone-300 rounded-lg bg-white/80 hover:border-primary/50 hover:bg-white/90 transition-all h-full shadow-sm"
                data-testid={`card-figure-${figure.id}`}
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h3 className="text-lg font-serif font-semibold text-primary group-hover:underline">
                      {figure.name}
                    </h3>
                    <p className="text-xs text-muted-foreground font-serif italic">
                      ({figure.pronunciation})
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 items-end">
                    {figure.examLevel && (
                      <span className={`text-xs px-2 py-0.5 rounded font-serif ${
                        figure.examLevel === "GCSE Core" ? "bg-green-100 text-green-700 border border-green-200" :
                        figure.examLevel === "GCSE Higher" ? "bg-blue-100 text-blue-700 border border-blue-200" :
                        figure.examLevel === "A-Level" ? "bg-purple-100 text-purple-700 border border-purple-200" :
                        "bg-stone-100 text-stone-600 border border-stone-200"
                      }`}>
                        {figure.examLevel}
                      </span>
                    )}
                    <span className={`text-xs px-2 py-0.5 rounded font-mono ${
                      figure.difficulty === "Apprentice" ? "bg-emerald-100 text-emerald-700" :
                      figure.difficulty === "Scholar" ? "bg-blue-100 text-blue-700" :
                      "bg-amber-100 text-amber-700"
                    }`}>
                      {figure.difficulty}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-stone-800 font-serif mt-2 line-clamp-2">
                  {figure.definition}
                </p>
                <p className="text-xs text-muted-foreground font-serif mt-2 italic line-clamp-1">
                  "{figure.example}"
                </p>
                <div className="flex items-center gap-1 text-xs text-primary mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Learn more</span>
                  <ChevronRight className="w-3 h-3" />
                </div>
              </article>
            </Link>
          ))
        ) : (
          <div className="col-span-full text-center py-20 text-muted-foreground font-serif italic">
            No flowers found in this part of the garden...
          </div>
        )}
      </div>
    </div>
  );
}
