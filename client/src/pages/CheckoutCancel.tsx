import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function CheckoutCancel() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center px-4">
      <div className="max-w-lg mx-auto text-center">
        <h1 className="text-2xl font-bold text-amber-900 mb-4 font-serif">
          Checkout Cancelled
        </h1>
        
        <p className="text-amber-700 mb-8">
          No worries! You can upgrade to the Scholar's License anytime.
        </p>

        <div className="space-y-4">
          <Link href="/upgrade">
            <Button 
              data-testid="button-try-again"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white"
            >
              Try Again
            </Button>
          </Link>
          
          <Link href="/">
            <Button 
              data-testid="button-go-home"
              variant="outline" 
              className="w-full border-amber-400 text-amber-700 hover:bg-amber-50 flex items-center justify-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Return Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
