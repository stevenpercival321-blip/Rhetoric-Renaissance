import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../hooks/useAuth";
import { apiRequest } from "../lib/queryClient";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Crown, BookOpen, Swords, Infinity, LogIn, Loader2, Shield } from "lucide-react";

interface StripePrice {
  product_id: string;
  product_name: string;
  product_description: string | null;
  price_id: string;
  unit_amount: number;
  currency: string;
}

export default function Upgrade() {
  const { user, isPremium, refetch } = useAuth();
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { data: productsData, isLoading: productsLoading } = useQuery<{ data: StripePrice[] }>({
    queryKey: ["/api/products"],
  });

  const prices = productsData?.data || [];
  
  // Prefer GBP prices, fallback to USD
  const monthlyPrice = prices.find(p => p.unit_amount === 399 && p.currency === 'gbp') || 
                       prices.find(p => p.unit_amount === 499);
  const lifetimePrice = prices.find(p => p.unit_amount === 999 && p.currency === 'gbp') || 
                        prices.find(p => p.unit_amount === 1299);
  
  const getCurrencySymbol = (currency: string) => currency === 'gbp' ? '£' : '$';

  const handleCheckout = async (priceId: string, isSubscription: boolean) => {
    setLoading(priceId);
    setError(null);
    try {
      const response = await apiRequest("POST", "/api/checkout", { priceId, isSubscription });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError("No checkout URL received. Please try again.");
      }
    } catch (error: any) {
      console.error("Checkout error:", error);
      setError(error.message || "Failed to start checkout. Please try again.");
    } finally {
      setLoading(null);
    }
  };

  if (isPremium) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <Crown className="h-16 w-16 text-amber-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-amber-900 mb-4 font-serif">
            Thou Art a Learned Scholar!
          </h1>
          <p className="text-amber-700 text-lg">
            You have full access to all 190+ rhetorical figures in The Garden of Eloquence.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Crown className="h-12 w-12 text-amber-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-amber-900 mb-4 font-serif">
            Scholar's License
          </h1>
          <p className="text-amber-700 text-lg max-w-2xl mx-auto">
            Unlock the complete Garden of Eloquence and master the art of Renaissance rhetoric
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="border-2 border-amber-200 bg-white/80">
            <CardHeader>
              <CardTitle className="text-xl text-amber-900 font-serif">Free Apprentice</CardTitle>
              <CardDescription>Your current access</CardDescription>
              <div className="text-3xl font-bold text-amber-600 mt-4">£0</div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-amber-800">
                  <Check className="h-5 w-5 text-amber-500" />
                  <span>49 Apprentice figures</span>
                </li>
                <li className="flex items-center gap-2 text-amber-800">
                  <Check className="h-5 w-5 text-amber-500" />
                  <span>10 quiz questions per session</span>
                </li>
                <li className="flex items-center gap-2 text-amber-800">
                  <Check className="h-5 w-5 text-amber-500" />
                  <span>Solo practice mode</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-2 border-amber-500 bg-gradient-to-br from-amber-50 to-orange-50 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-amber-500 text-white px-3 py-1 text-sm font-semibold rounded-bl-lg">
              Recommended
            </div>
            <CardHeader>
              <CardTitle className="text-xl text-amber-900 font-serif flex items-center gap-2">
                <Crown className="h-5 w-5" />
                Scholar's License
              </CardTitle>
              <CardDescription>Full access to the garden</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2 text-amber-800">
                  <BookOpen className="h-5 w-5 text-amber-600" />
                  <span><strong>190+</strong> rhetorical figures</span>
                </li>
                <li className="flex items-center gap-2 text-amber-800">
                  <Infinity className="h-5 w-5 text-amber-600" />
                  <span>Unlimited quiz questions</span>
                </li>
                <li className="flex items-center gap-2 text-amber-800">
                  <Swords className="h-5 w-5 text-amber-600" />
                  <span>Battle mode with friends</span>
                </li>
                <li className="flex items-center gap-2 text-amber-800">
                  <Check className="h-5 w-5 text-amber-600" />
                  <span>Scholar & Master figures</span>
                </li>
              </ul>

              {/* Show pricing header */}
              {!productsLoading && lifetimePrice && (
                <div className="text-center mb-4">
                  <div className="text-3xl font-bold text-amber-900">
                    {getCurrencySymbol(lifetimePrice.currency)}{(lifetimePrice.unit_amount / 100).toFixed(2)}
                  </div>
                  <p className="text-amber-600 text-sm">one-time payment</p>
                  {monthlyPrice && (
                    <p className="text-amber-500 text-xs mt-1">
                      or {getCurrencySymbol(monthlyPrice.currency)}{(monthlyPrice.unit_amount / 100).toFixed(2)}/month
                    </p>
                  )}
                </div>
              )}

              <div className="space-y-3">
                {!user ? (
                  <>
                    <Button
                      data-testid="button-login-to-upgrade"
                      onClick={() => window.location.href = "/login"}
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg"
                    >
                      <LogIn className="mr-2 h-5 w-5" />
                      Sign in to Upgrade
                    </Button>
                    <p className="text-sm text-amber-600 text-center">
                      Sign in with your email to purchase
                    </p>
                  </>
                ) : productsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin text-amber-600" />
                  </div>
                ) : prices.length === 0 ? (
                  <div className="text-center py-4">
                    <p className="text-amber-700 mb-2">Pricing is being configured.</p>
                    <p className="text-sm text-amber-600">Please check back shortly or contact support.</p>
                  </div>
                ) : (
                  <>
                    {lifetimePrice && (
                      <Button
                        data-testid="button-upgrade-lifetime"
                        onClick={() => handleCheckout(lifetimePrice.price_id, false)}
                        disabled={loading === lifetimePrice.price_id}
                        className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg"
                      >
                        {loading === lifetimePrice.price_id ? (
                          <Loader2 className="h-5 w-5 animate-spin mr-2" />
                        ) : null}
                        {getCurrencySymbol(lifetimePrice.currency)}{(lifetimePrice.unit_amount / 100).toFixed(2)} — Lifetime Access
                      </Button>
                    )}
                    {monthlyPrice && (
                      <Button
                        data-testid="button-upgrade-monthly"
                        onClick={() => handleCheckout(monthlyPrice.price_id, true)}
                        disabled={loading === monthlyPrice.price_id}
                        variant="outline"
                        className="w-full border-amber-400 text-amber-700 hover:bg-amber-50 py-5"
                      >
                        {loading === monthlyPrice.price_id ? (
                          <Loader2 className="h-5 w-5 animate-spin mr-2" />
                        ) : null}
                        {getCurrencySymbol(monthlyPrice.currency)}{(monthlyPrice.unit_amount / 100).toFixed(2)}/month
                      </Button>
                    )}
                    {error && (
                      <p className="text-red-600 text-sm text-center mt-2">{error}</p>
                    )}
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="bg-amber-100/60 rounded-lg p-4 mb-6 border border-amber-200 flex items-center gap-3">
          <Shield className="h-8 w-8 text-amber-600 flex-shrink-0" />
          <div>
            <p className="font-semibold text-amber-900">14-Day Money-Back Guarantee</p>
            <p className="text-sm text-amber-700">
              Not satisfied? Get a full refund within 14 days, no questions asked. Request directly from your Settings page.
            </p>
          </div>
        </div>

        <div className="text-center text-amber-600 text-sm">
          <p>Secure payment powered by Stripe. Cancel monthly subscription anytime.</p>
        </div>
      </div>
    </div>
  );
}
