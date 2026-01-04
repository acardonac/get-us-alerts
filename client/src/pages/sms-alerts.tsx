import { Link } from "wouter";
import { ArrowLeft, Menu, ExternalLink, AlertTriangle, Bell, MapPin, Plane, HelpCircle } from "lucide-react";
import { WiHurricane } from "react-icons/wi";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import logoImage from "@assets/getusalerts-logo_1767495575571.png";

interface ResourceCardProps {
  title: string;
  description: string;
  url: string;
  extra?: React.ReactNode;
}

function ResourceCard({ title, description, url, extra }: ResourceCardProps) {
  return (
    <Card className="h-full flex flex-col">
      <CardContent className="p-5 flex flex-col flex-1">
        <h4 className="font-medium mb-2">{title}</h4>
        <p className="text-sm text-muted-foreground mb-3 flex-1">{description}</p>
        {extra && <div className="mb-3">{extra}</div>}
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex"
        >
          <Button variant="outline" size="sm">
            Open official page
            <ExternalLink className="w-3 h-3 ml-2" />
          </Button>
        </a>
      </CardContent>
    </Card>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="space-y-1">
      <h4 className="font-medium flex items-center gap-2">
        <HelpCircle className="w-4 h-4 text-muted-foreground" />
        {question}
      </h4>
      <p className="text-sm text-muted-foreground pl-6">{answer}</p>
    </div>
  );
}

export default function SMSAlerts() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" data-testid="button-back-dashboard">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Link href="/">
                <img 
                  src={logoImage} 
                  alt="Get US Alerts" 
                  className="h-20 w-auto" 
                />
              </Link>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" data-testid="button-nav-menu">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[280px]">
                  <SheetHeader>
                    <SheetTitle>
                      <img 
                        src={logoImage} 
                        alt="Get US Alerts" 
                        className="h-12 w-auto" 
                      />
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="mt-6 flex flex-col gap-2">
                    <Link href="/" className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate" data-testid="nav-link-home">
                      Home
                    </Link>
                    <Link href="/preparedness-tools" className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate" data-testid="nav-link-preparedness">
                      Preparedness Tools
                    </Link>
                    <Link href="/sms-alerts" className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate" data-testid="nav-link-sms">
                      SMS Alerts
                    </Link>
                    <Link href="/about" className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate" data-testid="nav-link-about">
                      About
                    </Link>
                    <Link href="/ai-transparency" className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate" data-testid="nav-link-ai-transparency">
                      AI Transparency
                    </Link>
                    <Link href="/faqs" className="flex items-center gap-2 px-3 py-2 text-sm rounded-md hover-elevate" data-testid="nav-link-faqs">
                      FAQs
                    </Link>
                    <div className="border-t my-2" />
                    <Link href="/terms" className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground rounded-md hover-elevate" data-testid="nav-link-terms">
                      Terms of Use
                    </Link>
                    <Link href="/privacy" className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground rounded-md hover-elevate" data-testid="nav-link-privacy">
                      Privacy Policy
                    </Link>
                    <Link href="/disclaimer" className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground rounded-md hover-elevate" data-testid="nav-link-disclaimer">
                      Disclaimer
                    </Link>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 lg:px-8 py-8 space-y-8">
        <div className="space-y-4">
          <Badge variant="secondary" className="text-xs">Official SMS Services</Badge>
          <h1 className="text-3xl font-bold" data-testid="text-page-title">SMS Alerts</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Learn how to enroll in official government-run mobile and SMS alert services to receive emergency notifications directly on your phone.
          </p>
        </div>

        <Card className="bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800">
          <CardContent className="p-5">
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="space-y-2 text-sm">
                <p className="font-medium text-amber-900 dark:text-amber-100">
                  Get US Alerts is an independent informational site and does not send SMS alerts.
                </p>
                <p className="text-amber-800 dark:text-amber-200">
                  SMS and email alerts are managed by official government agencies and may vary by region. The services listed below are operated by federal, state, and local authorities.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <Bell className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold">Ready.gov Text Alerts (National)</h2>
          </div>
          <p className="text-muted-foreground">
            FEMA's Ready.gov offers a national text alert service to receive emergency preparedness tips and alerts.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <ResourceCard
              title="Ready.gov Alerts"
              description="Sign up for official FEMA emergency alerts and preparedness information delivered to your phone."
              url="https://www.ready.gov/alerts"
              extra={
                <p className="text-xs bg-muted p-2 rounded-md">
                  To opt in: Text <span className="font-mono font-medium">READY</span> to <span className="font-mono font-medium">43362</span> (4FEMA). Standard message rates may apply.
                </p>
              }
            />
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <WiHurricane className="w-6 h-6 text-amber-500" />
            <h2 className="text-xl font-semibold">National Weather Service (NWS) Alerts</h2>
          </div>
          <p className="text-muted-foreground">
            The NWS provides region-specific weather alerts through official channels including email subscriptions and social media.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <ResourceCard
              title="NWS Subscribe"
              description="Subscribe to official weather alerts for your area through email, RSS, or social media channels managed by NWS."
              url="https://www.weather.gov/subscribe"
            />
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <MapPin className="w-6 h-6 text-green-500" />
            <h2 className="text-xl font-semibold">State & Local Emergency Alert Systems</h2>
          </div>
          <p className="text-muted-foreground">
            Most actionable public safety alerts—such as evacuation orders, shelter-in-place notices, and local emergencies—come from your state or county emergency management agency.
          </p>
          <Card>
            <CardContent className="p-5 space-y-3">
              <h4 className="font-medium">How to find your local alert system:</h4>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc pl-5">
                <li>Search for "[Your State] emergency management" or "[Your County] emergency alerts"</li>
                <li>Visit your state or county government website and look for "Emergency Alerts" or "Notify Me" sections</li>
                <li>Many areas use systems like CodeRED, Everbridge, or Nixle—sign up through your local government's official page</li>
                <li>Check if your area participates in Wireless Emergency Alerts (WEA), which are automatic on most phones</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <Plane className="w-6 h-6 text-blue-500" />
            <h2 className="text-xl font-semibold">Travel Notifications</h2>
          </div>
          <p className="text-muted-foreground">
            For international travelers, the State Department offers official updates and emergency notifications.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <ResourceCard
              title="STEP Enrollment"
              description="Register with the Smart Traveler Enrollment Program to receive official security updates and emergency assistance while traveling abroad."
              url="https://step.state.gov/"
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Frequently Asked Questions</h2>
          <Card>
            <CardContent className="p-5 space-y-4">
              <FAQItem
                question="Why should I sign up for local alerts?"
                answer="Local alerts provide the most specific and actionable information during emergencies, including evacuation routes, shelter locations, and real-time updates from authorities in your area."
              />
              <FAQItem
                question="Will Get US Alerts text me?"
                answer="No. Get US Alerts is an informational website only. We do not send SMS, email, or push notifications. All alert services listed on this page are managed by official government agencies."
              />
              <FAQItem
                question="Are these services free?"
                answer="Government alert services are typically free to enroll. However, standard messaging and data rates from your mobile carrier may apply when receiving text messages."
              />
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t mt-12">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 py-6 space-y-4">
          <div className="flex flex-wrap justify-center gap-4 text-xs">
            <Link href="/about" className="text-muted-foreground hover:text-foreground">About</Link>
            <Link href="/terms" className="text-muted-foreground hover:text-foreground">Terms of Use</Link>
            <Link href="/privacy" className="text-muted-foreground hover:text-foreground">Privacy</Link>
            <Link href="/disclaimer" className="text-muted-foreground hover:text-foreground">Disclaimer</Link>
            <Link href="/faqs" className="text-muted-foreground hover:text-foreground">FAQs</Link>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            Get US Alerts is an independent informational website and is not affiliated with or endorsed by any U.S. government agency.
          </p>
        </div>
      </footer>
    </div>
  );
}
