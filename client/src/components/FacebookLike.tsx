import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ThumbsUp } from "lucide-react";

declare global {
  interface Window {
    FB?: {
      init: (params: object) => void;
      XFBML: {
        parse: () => void;
      };
    };
  }
}

export default function FacebookLike() {
  useEffect(() => {
    if (window.FB) {
      window.FB.XFBML.parse();
    } else {
      const script = document.createElement('script');
      script.src = 'https://connect.facebook.net/en_GB/sdk.js#xfbml=1&version=v18.0';
      script.async = true;
      script.defer = true;
      script.crossOrigin = 'anonymous';
      document.body.appendChild(script);
    }
  }, []);

  return (
    <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200" data-testid="card-facebook-like">
      <CardContent className="py-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ThumbsUp className="w-6 h-6 text-blue-600" />
          <div>
            <p className="font-serif font-medium text-stone-700">Like us on Facebook</p>
            <p className="text-sm text-muted-foreground">Stay updated with new figures and features</p>
          </div>
        </div>
        <div 
          className="fb-like" 
          data-href="https://www.facebook.com/witandworduk"
          data-width=""
          data-layout="button_count"
          data-action="like"
          data-size="large"
          data-share="true"
        />
      </CardContent>
    </Card>
  );
}
