import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, BookOpen, Feather } from "lucide-react";

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "why-rhetoric-matters-gcse-english",
    title: "Why Rhetoric Matters: A Secret Weapon for GCSE English Success",
    excerpt: "Discover how understanding rhetorical devices can transform your essays from good to outstanding, and why examiners love to see them used well.",
    content: `
## The Hidden Language of Persuasion

When Shakespeare wrote "To be, or not to be," he wasn't just pondering existence—he was using **antithesis**, one of the most powerful rhetorical devices in the English language. And here's the exciting part: you can use these same techniques to dramatically improve your GCSE English grades.

### What Are Rhetorical Devices?

Rhetorical devices are techniques that writers and speakers use to persuade, engage, and move their audience. They've been studied since ancient Greece, and the Tudor scholars who compiled works like Henry Peacham's "The Garden of Eloquence" (1577) catalogued over 200 of them.

But here's what most students don't realise: **examiners actively look for these devices in your essays**.

### Three Devices That Will Transform Your Writing

**1. Anaphora (Repetition at the Start)**

This is when you repeat the same word or phrase at the beginning of successive sentences or clauses. Martin Luther King Jr. used it famously: "I have a dream... I have a dream... I have a dream."

Try it in your essays: "The character shows courage. The character shows resilience. The character shows, ultimately, the strength to overcome."

**2. Tricolon (The Rule of Three)**

Things that come in threes are inherently satisfying. "Veni, vidi, vici" (I came, I saw, I conquered) is perhaps the most famous example.

In your analysis: "Dickens uses this technique to create tension, build sympathy, and ultimately challenge Victorian attitudes."

**3. Antithesis (Contrasting Ideas)**

Placing opposing ideas side by side creates emphasis and clarity. "It was the best of times, it was the worst of times."

In your essays: "While the protagonist seeks freedom, the antagonist represents constraint."

### Why This Matters for Your Exams

AQA, Edexcel, and OCR all reward students who can:
- Identify rhetorical devices in texts
- Explain their effects on readers
- Use sophisticated language in their own writing

By learning even a handful of these devices, you're gaining tools that set you apart from other candidates.

### Start Your Journey

The Garden of Eloquence app is designed to help you master these devices through:
- **Flashcards** for quick revision
- **Quizzes** to test your knowledge
- **Real examples** from Shakespeare, speeches, and literature

Whether you're preparing for GCSE or A-Level, understanding rhetoric isn't just about passing exams—it's about becoming a more persuasive, eloquent communicator for life.

---

*Ready to explore the garden? Start with our [collection of 210 rhetorical figures](/figures) or test yourself with a [quick quiz](/quiz).*
    `,
    author: "The Wit & Word Team",
    date: "2026-01-05",
    readTime: "5 min read",
    category: "Study Tips"
  }
];

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  if (selectedPost) {
    return (
      <div className="max-w-3xl mx-auto space-y-8">
        <Button 
          variant="ghost" 
          onClick={() => setSelectedPost(null)}
          className="font-serif"
          data-testid="button-back-to-blog"
        >
          ← Back to Blog
        </Button>

        <article className="prose prose-stone max-w-none">
          <div className="not-prose mb-8">
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-serif rounded-full mb-4">
              {selectedPost.category}
            </span>
            <h1 className="text-4xl font-serif font-bold text-primary mb-4">
              {selectedPost.title}
            </h1>
            <div className="flex items-center gap-4 text-muted-foreground text-sm font-serif">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {new Date(selectedPost.date).toLocaleDateString('en-GB', { 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {selectedPost.readTime}
              </span>
            </div>
          </div>

          <div 
            className="font-serif text-lg leading-relaxed space-y-4 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-primary [&>h2]:mt-8 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-foreground [&>h3]:mt-6 [&>h3]:mb-3 [&>p]:text-stone-700 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2 [&>strong]:text-primary"
            dangerouslySetInnerHTML={{ 
              __html: selectedPost.content
                .replace(/^## (.*$)/gm, '<h2>$1</h2>')
                .replace(/^### (.*$)/gm, '<h3>$1</h3>')
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-primary underline hover:no-underline">$1</a>')
                .replace(/^- (.*$)/gm, '<li>$1</li>')
                .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
                .replace(/\n\n/g, '</p><p>')
                .replace(/^(?!<[hup])/gm, '<p>')
                .replace(/(?<![>])$/gm, '</p>')
                .replace(/<p><\/p>/g, '')
                .replace(/<p>(<[hul])/g, '$1')
                .replace(/(<\/[hul][^>]*>)<\/p>/g, '$1')
                .replace(/---/g, '<hr class="my-8 border-stone-300">')
            }}
          />

          <div className="not-prose mt-12 pt-8 border-t border-stone-300">
            <p className="text-sm text-muted-foreground font-serif">
              Written by {selectedPost.author}
            </p>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Feather className="w-8 h-8 text-primary rotate-[-45deg]" />
        </div>
        <h1 className="text-4xl font-serif font-bold text-primary">The Eloquence Blog</h1>
        <p className="text-xl text-muted-foreground font-serif max-w-2xl mx-auto">
          Tips, insights, and inspiration for mastering the art of rhetoric and excelling in English
        </p>
      </div>

      <div className="grid gap-6">
        {blogPosts.map((post) => (
          <Card 
            key={post.id} 
            className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:border-primary/30"
            onClick={() => setSelectedPost(post)}
            data-testid={`blog-post-${post.slug}`}
          >
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-serif rounded-full">
                  {post.category}
                </span>
                <span className="text-xs text-muted-foreground font-serif flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {post.readTime}
                </span>
              </div>
              <CardTitle className="text-2xl font-serif text-primary hover:text-primary/80 transition-colors">
                {post.title}
              </CardTitle>
              <CardDescription className="text-base font-serif">
                {post.excerpt}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground font-serif flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString('en-GB', { 
                    day: 'numeric', 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </span>
                <span className="text-primary font-serif text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read more <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {blogPosts.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-2xl font-serif font-bold text-foreground mb-2">Coming Soon</h2>
          <p className="text-muted-foreground font-serif">
            Our first blog posts are on the way. Check back soon!
          </p>
        </div>
      )}
    </div>
  );
}
