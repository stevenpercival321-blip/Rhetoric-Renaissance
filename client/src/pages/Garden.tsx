import React, { useState } from "react";
import { figures, categories } from "@/lib/data";
import FigureCard from "@/components/FigureCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import ExpertTip from "@/components/ExpertTip";

export default function Garden() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFigures = figures.filter((figure) => {
    const matchesCategory = selectedCategory === "All" || figure.category === selectedCategory;
    const matchesSearch = figure.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          figure.definition.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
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
          />
        </div>
      </div>

      <ExpertTip className="max-w-2xl" />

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
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFigures.length > 0 ? (
          filteredFigures.map((figure, index) => (
            <FigureCard key={figure.id} figure={figure} index={index} />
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
