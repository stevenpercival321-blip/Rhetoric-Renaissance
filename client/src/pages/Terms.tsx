import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";

export default function Terms() {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-serif font-bold text-primary">Terms of Service</h1>
        <p className="text-muted-foreground font-serif">Last updated: December 2024</p>
      </div>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">1. Introduction</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>
            Welcome to Wit and Word ("we", "our", "us"). By accessing or using our website 
            witandword.co.uk ("the Site") and its services, you agree to be bound by these 
            Terms of Service.
          </p>
          <p>
            If you do not agree to these terms, please do not use our services.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">2. Description of Service</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>
            Wit and Word is an educational platform that helps users learn rhetorical figures 
            through interactive quizzes, flashcards, and spaced repetition learning. We offer 
            both free and premium subscription tiers.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">3. User Accounts</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>
            To access certain features, you must create an account by providing your email address. 
            You are responsible for maintaining the confidentiality of your account and for all 
            activities that occur under your account.
          </p>
          <p>
            You agree to provide accurate and complete information when creating your account 
            and to update your information as necessary.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">4. Premium Subscriptions</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>
            <strong>Scholar's License:</strong> Our premium tier provides access to all 190+ 
            rhetorical figures, unlimited quiz questions, challenge mode, and advanced difficulty levels.
          </p>
          <p>
            <strong>Payment:</strong> Premium subscriptions are processed securely through Stripe. 
            Prices are displayed in GBP and include applicable taxes.
          </p>
          <p>
            <strong>Refunds:</strong> We offer a 14-day money-back guarantee for premium purchases. 
            Contact us at steve@witandword.co.uk if you're not satisfied.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">5. Acceptable Use</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>You agree not to:</p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Use the service for any unlawful purpose</li>
            <li>Attempt to gain unauthorized access to our systems</li>
            <li>Interfere with or disrupt the service</li>
            <li>Copy, reproduce, or redistribute our content without permission</li>
            <li>Use automated systems to access the service without our consent</li>
          </ul>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">6. Intellectual Property</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>
            The content on Wit and Word, including definitions, examples, and educational materials, 
            is protected by copyright. Historical literary quotes used as examples (such as those 
            from Shakespeare and the King James Bible) are in the public domain.
          </p>
          <p>
            You may use the service for personal, non-commercial educational purposes. 
            Reproduction or distribution of our original content requires written permission.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">7. Limitation of Liability</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>
            The service is provided "as is" without warranties of any kind. We do not guarantee 
            that the service will be uninterrupted or error-free.
          </p>
          <p>
            To the maximum extent permitted by law, we shall not be liable for any indirect, 
            incidental, special, or consequential damages arising from your use of the service.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">8. Changes to Terms</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>
            We may update these Terms from time to time. We will notify you of any material 
            changes by posting the new Terms on this page with an updated date.
          </p>
          <p>
            Your continued use of the service after changes become effective constitutes 
            acceptance of the revised Terms.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">9. Contact Us</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>
            If you have any questions about these Terms, please contact us at:
          </p>
          <p>
            Email: <a href="mailto:steve@witandword.co.uk" className="text-primary underline hover:text-primary/80">steve@witandword.co.uk</a>
          </p>
        </CardContent>
      </Card>

      <div className="text-center pt-4">
        <p className="text-sm text-muted-foreground">
          See also our <Link href="/privacy" className="text-primary underline hover:text-primary/80">Privacy & Cookie Policy</Link>
        </p>
      </div>
    </div>
  );
}
