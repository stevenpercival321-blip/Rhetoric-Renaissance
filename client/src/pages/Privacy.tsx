import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { setConsentStatus } from "@/components/CookieConsent";

export default function Privacy() {
  const handleManageCookies = () => {
    localStorage.removeItem("cookie_consent");
    window.location.reload();
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-serif font-bold text-primary">Privacy & Cookie Policy</h1>
        <p className="text-muted-foreground font-serif">Last updated: December 2024</p>
      </div>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">1. Introduction</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>
            Wit and Word ("we", "our", "us") is committed to protecting your privacy. 
            This policy explains how we collect, use, and protect your personal information 
            when you use our website witandword.co.uk ("the Site").
          </p>
          <p>
            We comply with the UK General Data Protection Regulation (UK GDPR), the Data Protection 
            Act 2018, and the Privacy and Electronic Communications Regulations (PECR).
          </p>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">2. Information We Collect</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p><strong>Account Information:</strong> When you sign in via Replit, we receive your email address, name, and profile image to create your account.</p>
          <p><strong>Quiz Data:</strong> We store your quiz results and progress to track your learning.</p>
          <p><strong>Payment Information:</strong> If you upgrade to premium, payments are processed securely by Stripe. We do not store your card details.</p>
          <p><strong>Analytics Data:</strong> With your consent, we use Google Analytics to understand how visitors use our site (see Cookies section below).</p>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">3. How We Use Your Information</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>We use your information to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide and maintain your account</li>
            <li>Save your quiz progress and results</li>
            <li>Process premium subscriptions</li>
            <li>Improve our service based on usage patterns (with consent)</li>
            <li>Respond to your enquiries</li>
          </ul>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">4. Cookies</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p><strong>Essential Cookies:</strong> These are necessary for the site to function and cannot be disabled. They include:</p>
          <ul className="list-disc pl-6 space-y-1 mb-4">
            <li><strong>Session cookie</strong> - Keeps you logged in during your visit</li>
            <li><strong>Cookie consent</strong> - Remembers your cookie preferences</li>
          </ul>

          <p><strong>Analytics Cookies (Optional):</strong> With your consent, we use Google Analytics to collect anonymous information about how you use our site:</p>
          <ul className="list-disc pl-6 space-y-1 mb-4">
            <li><strong>_ga, _ga_*</strong> - Google Analytics cookies that help us understand page views and user journeys</li>
          </ul>

          <p>Analytics cookies are only set if you click "Accept" on our cookie banner. You can change your preference at any time:</p>
          
          <Button 
            variant="outline" 
            onClick={handleManageCookies}
            className="font-serif mt-2"
            data-testid="button-manage-cookies"
          >
            Manage Cookie Preferences
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">5. Data Sharing</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>We share data only with:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Replit</strong> - For authentication services</li>
            <li><strong>Stripe</strong> - For payment processing</li>
            <li><strong>Google Analytics</strong> - For anonymous usage statistics (with consent)</li>
          </ul>
          <p>We do not sell your personal data to third parties.</p>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">6. Your Rights</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>Under UK GDPR, you have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of your data</li>
            <li>Withdraw consent for analytics cookies</li>
            <li>Lodge a complaint with the ICO (ico.org.uk)</li>
          </ul>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">7. Data Retention</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>We retain your account data for as long as your account is active. Quiz results are kept to track your progress. You can request deletion of your account and associated data at any time.</p>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">8. Content Attributions</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>
            Scripture quotations from The Authorized (King James) Version. Rights in the Authorized 
            Version in the United Kingdom are vested in the Crown. Reproduced by permission of the 
            Crown's patentee, Cambridge University Press.
          </p>
          <p>
            Quotations from Shakespeare and other Renaissance literature are used for educational 
            purposes to illustrate rhetorical figures.
          </p>
        </CardContent>
      </Card>

      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle className="font-serif text-xl">9. Contact Us</CardTitle>
        </CardHeader>
        <CardContent className="font-serif text-stone-700 space-y-4">
          <p>For privacy-related enquiries or to exercise your data rights, please contact us at:</p>
          <p><a href="mailto:admin@witandword.co.uk" className="text-primary underline hover:no-underline">admin@witandword.co.uk</a></p>
        </CardContent>
      </Card>
    </div>
  );
}
