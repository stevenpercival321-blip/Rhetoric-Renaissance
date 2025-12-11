import { useEffect, useState } from "react";
import { Link, useSearch } from "wouter";
import { useAuth } from "../hooks/useAuth";
import { apiRequest } from "../lib/queryClient";
import { Button } from "@/components/ui/button";
import { Crown, BookOpen, ArrowRight, AlertCircle } from "lucide-react";

export default function CheckoutSuccess() {
  const { refetch } = useAuth();
  const [upgraded, setUpgraded] = useState(false);
  const [error, setError] = useState(false);
  const searchParams = new URLSearchParams(window.location.search);
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    const verifyPayment = async () => {
      if (!sessionId) {
        setError(true);
        return;
      }

      try {
        const response = await apiRequest("POST", "/api/verify-payment", { sessionId });
        const data = await response.json();
        
        if (data.success && data.isPremium) {
          await refetch();
          setUpgraded(true);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Error verifying payment:", err);
        setError(true);
      }
    };
    verifyPayment();
  }, [refetch, sessionId]);

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center px-4">
        <div className="max-w-lg mx-auto text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-amber-900 mb-4 font-serif">
            Verification Issue
          </h1>
          <p className="text-amber-700 mb-6">
            We couldn't verify your payment. Please contact support if you were charged.
          </p>
          <Link href="/">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white">
              Return Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (!upgraded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-amber-700 font-serif">Verifying your payment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 flex items-center justify-center px-4">
      <div className="max-w-lg mx-auto text-center">
        <div className="bg-amber-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
          <Crown className="h-12 w-12 text-amber-600" />
        </div>
        
        <h1 className="text-3xl font-bold text-amber-900 mb-4 font-serif">
          Welcome, Learned Scholar!
        </h1>
        
        <p className="text-amber-700 text-lg mb-8">
          Thy payment hath been received. The full Garden of Eloquence now lies open before thee—
          200+ rhetorical figures await thy study.
        </p>

        <div className="space-y-4">
          <Link href="/garden">
            <Button 
              data-testid="button-explore-garden"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg flex items-center justify-center gap-2"
            >
              <BookOpen className="h-5 w-5" />
              Explore the Full Garden
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          
          <Link href="/quiz">
            <Button 
              data-testid="button-start-quiz"
              variant="outline" 
              className="w-full border-amber-400 text-amber-700 hover:bg-amber-50 py-5"
            >
              Start an Unlimited Quiz
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
