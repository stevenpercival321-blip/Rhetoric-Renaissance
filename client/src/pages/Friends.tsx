import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, ArrowLeft, Heart } from "lucide-react";
import { Link } from "wouter";
import { useSEO } from "@/hooks/useSEO";

interface FriendLink {
  name: string;
  url: string;
  description: string;
}

const friends: FriendLink[] = [
  {
    name: "Unquantifiable",
    url: "https://johnraymondfowler.wordpress.com/",
    description: "A thoughtful blog exploring mindfulness, neuroscience, and the wisdom traditions. Written by John Raymond Fowler, a devoted student of Buddhist teachings who seeks truth in science and contemplation alike."
  }
];

export default function Friends() {
  useSEO({
    title: "Friends & Links - The Garden of Eloquence",
    description: "Friends of the Garden of Eloquence. Blogs and websites we recommend.",
    canonicalUrl: "https://www.witandword.co.uk/friends",
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 px-4 py-8">
      <Link href="/" className="inline-flex items-center text-primary hover:underline font-serif mb-4" data-testid="link-back-home">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Home
      </Link>

      <header className="text-center space-y-4 border-b border-stone-300 pb-8">
        <Heart className="w-16 h-16 mx-auto text-primary" />
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary">
          Friends & Links
        </h1>
        <p className="text-lg text-muted-foreground font-serif max-w-2xl mx-auto">
          Fellow travellers in the pursuit of eloquence and wisdom
        </p>
      </header>

      <section className="space-y-6">
        <p className="font-serif text-stone-700 text-center max-w-2xl mx-auto">
          The Garden of Eloquence is grateful to these friends who have shared our work with their readers. 
          We commend their blogs and websites to you.
        </p>

        <div className="grid gap-6">
          {friends.map((friend) => (
            <Card key={friend.url} className="bg-gradient-to-br from-amber-50 to-stone-50 border-amber-200 hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="font-serif text-xl flex items-center gap-2">
                  {friend.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="font-serif text-base text-stone-600">
                  {friend.description}
                </CardDescription>
                <a 
                  href={friend.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary hover:underline font-serif"
                  data-testid={`link-friend-${friend.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  Visit {friend.name} <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-primary/5 via-amber-50 to-primary/5 rounded-lg p-8 text-center space-y-4">
        <h2 className="text-2xl font-serif font-bold text-primary">
          Link to Us?
        </h2>
        <p className="font-serif text-stone-700 max-w-2xl mx-auto">
          If you've written about The Garden of Eloquence on your blog or website, we'd love to hear from you. 
          We're always happy to acknowledge those who help spread the art of rhetoric.
        </p>
        <p className="text-sm text-muted-foreground font-serif">
          Contact: hello@witandword.co.uk
        </p>
      </section>
    </div>
  );
}
