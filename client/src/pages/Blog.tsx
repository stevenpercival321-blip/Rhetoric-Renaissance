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
    title: "Why Rhetoric Matters: How Rhetorical Devices Are Tested in GCSE English",
    excerpt: "Rhetorical devices aren't just fancy terms—they're explicitly tested in your GCSE exams. Here's what the mark schemes actually say and how to use this knowledge.",
    content: `
## What the Exam Boards Actually Test

When Shakespeare wrote "To be, or not to be," he wasn't just pondering existence—he was using **antithesis**, one of the most powerful rhetorical devices in the English language. And here's the important part: **identifying and using these devices is explicitly tested in your GCSE English exams**.

### The Evidence: What Mark Schemes Say

Don't just take our word for it. The exam boards are clear about what they're looking for:

**AQA English Language Mark Scheme** ([Official PDF](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-87002-MS-JUN23.PDF)) explicitly states that for **Upper Level 4 marks (22-24 out of 24)** in the writing questions, examiners look for "extensive and ambitious vocabulary with sustained crafting of linguistic devices." This is the highest tier of assessment for vocabulary and language use.

**AQA's Paper 2, Question 5** specifically tests persuasive writing where rhetorical devices earn marks. According to [Save My Exams](https://www.savemyexams.com/gcse/english-language/aqa/17/revision-notes/paper-2/question-5/paper-2-question-5-persuasive-language-techniques/), students should use techniques including rhetorical questions, emotive language, and the rule of three.

**For analysis tasks**, students must explain *how and why* rhetorical devices persuade audiences—not just identify them. Higher grades require explaining the effect of devices on readers.

### Three Devices Worth Learning

**1. Anaphora (Repetition at the Start)**

This is when you repeat the same word or phrase at the beginning of successive sentences or clauses. Martin Luther King Jr. used it famously: "I have a dream... I have a dream... I have a dream."

Try it in your essays: "The character shows courage. The character shows resilience. The character shows, ultimately, the strength to overcome."

**2. Tricolon (The Rule of Three)**

Things that come in threes are inherently satisfying. "Veni, vidi, vici" (I came, I saw, I conquered) is perhaps the most famous example.

In your analysis: "Dickens uses this technique to create tension, build sympathy, and ultimately challenge Victorian attitudes."

**3. Antithesis (Contrasting Ideas)**

Placing opposing ideas side by side creates emphasis and clarity. "It was the best of times, it was the worst of times."

In your essays: "While the protagonist seeks freedom, the antagonist represents constraint."

### How This Helps Your Grades

According to [Revision World](https://revisionworld.com/gcse-revision/english-language-gcse/writing/rhetorical-devices), rhetorical devices are "linguistic devices that make your language more persuasive and convincing." The exam boards reward students who can:

- **Identify** rhetorical devices in texts (reading analysis)
- **Explain their effects** on readers (not just name them)
- **Use them effectively** in their own writing (persuasive/creative writing)

This isn't about learning fancy terms to impress examiners. It's about understanding *how* effective writing works—skills that are directly assessed in your exams.

### Start Practising

The Garden of Eloquence is designed to help you recognise and use these devices through:
- **Flashcards** for learning the terminology
- **Quizzes** with real examples from literature
- **210 figures** from Henry Peacham's 1577 rhetorical handbook

Whether you're preparing for GCSE or A-Level, understanding rhetoric helps you both analyse texts more deeply and write more persuasively.

---

*Ready to explore? Start with our [collection of rhetorical figures](/figures) or test yourself with a [quick quiz](/quiz).*

**Sources:**
- [AQA GCSE English Language 8700 Mark Scheme (June 2023 PDF)](https://filestore.aqa.org.uk/sample-papers-and-mark-schemes/2023/june/AQA-87002-MS-JUN23.PDF) - see Level 4 descriptors for "sustained crafting of linguistic devices"
- [AQA Assessment Resources Page](https://www.aqa.org.uk/subjects/english/gcse/english-language-8700/assessment-resources)
- [Revision World: Rhetorical Devices](https://revisionworld.com/gcse-revision/english-language-gcse/writing/rhetorical-devices)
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

        <article className="readable-box prose prose-stone max-w-none">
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
            className="font-serif text-lg leading-relaxed space-y-4 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-primary [&>h2]:mt-8 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-foreground [&>h3]:mt-6 [&>h3]:mb-3 [&>p]:text-stone-800 [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:space-y-2 [&>strong]:text-primary"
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
      <div className="readable-box text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Feather className="w-8 h-8 text-primary rotate-[-45deg]" />
        </div>
        <h1 className="text-4xl font-serif font-bold text-primary">The Eloquence Blog</h1>
        <p className="text-xl text-stone-700 font-serif max-w-2xl mx-auto">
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
