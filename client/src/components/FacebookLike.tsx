import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Facebook } from "lucide-react";

export default function FacebookLike() {
  return (
    <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200" data-testid="card-facebook-like">
      <CardContent className="py-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Facebook className="w-6 h-6 text-blue-600" />
          <div>
            <p className="font-serif font-medium text-stone-700">Follow us on Facebook</p>
            <p className="text-sm text-muted-foreground">Stay updated with new figures and features</p>
          </div>
        </div>
        <a 
          href="https://www.facebook.com/witandworduk" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <Button 
            className="bg-blue-600 hover:bg-blue-700 font-serif"
            data-testid="button-facebook-follow"
          >
            <Facebook className="w-4 h-4 mr-2" />
            Follow Page
          </Button>
        </a>
      </CardContent>
    </Card>
  );
}
