import { Link } from "wouter";
import { ArrowLeft, Menu, ExternalLink, AlertTriangle, Plane, Globe, Zap, ClipboardList } from "lucide-react";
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
}

function ResourceCard({ title, description, url }: ResourceCardProps) {
  return (
    <Card className="h-full flex flex-col">
      <CardContent className="p-5 flex flex-col flex-1">
        <h4 className="font-medium mb-2">{title}</h4>
        <p className="text-sm text-muted-foreground mb-4 flex-1">{description}</p>
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex"
        >
          <Button variant="outline" size="sm">
            Open official resource
            <ExternalLink className="w-3 h-3 ml-2" />
          </Button>
        </a>
      </CardContent>
    </Card>
  );
}

interface SectionProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
}

function Section({ icon, title, description, children }: SectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        {icon}
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>
      <p className="text-muted-foreground">{description}</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {children}
      </div>
    </section>
  );
}

export default function PreparednessTools() {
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

      <main className="max-w-5xl mx-auto px-4 lg:px-8 py-8 space-y-12">
        <div className="space-y-4">
          <Badge variant="secondary" className="text-xs">Official Resources</Badge>
          <h1 className="text-3xl font-bold" data-testid="text-page-title">Preparedness Tools</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Access official government resources to help you prepare for emergencies and stay safe. 
            All links lead directly to trusted federal agency websites.
          </p>
        </div>

        <Section
          icon={<WiHurricane className="w-6 h-6 text-amber-500" />}
          title="Extreme Weather Preparedness"
          description="Official guidance from Ready.gov and the National Weather Service to help you prepare for and stay safe during severe weather events."
        >
          <ResourceCard
            title="Hurricane Preparedness"
            description="Learn how to prepare before, during, and after a hurricane with official FEMA guidance."
            url="https://www.ready.gov/hurricanes"
          />
          <ResourceCard
            title="Wildfire Safety"
            description="Protect yourself and your property from wildfires with prevention and evacuation tips."
            url="https://www.ready.gov/wildfires"
          />
          <ResourceCard
            title="Flood Preparedness"
            description="Understand flood risks and learn how to stay safe before, during, and after flooding."
            url="https://www.ready.gov/floods"
          />
          <ResourceCard
            title="Severe Weather Safety"
            description="National Weather Service resources for tornadoes, thunderstorms, winter storms, and more."
            url="https://www.weather.gov/safety"
          />
        </Section>

        <Section
          icon={<Plane className="w-6 h-6 text-blue-500" />}
          title="Air Travel & Aviation Preparedness"
          description="FAA and TSA resources to help you navigate air travel safely and stay informed about airspace restrictions."
        >
          <ResourceCard
            title="Temporary Flight Restrictions (TFRs)"
            description="View current TFRs and understand airspace restrictions that may affect your travel plans."
            url="https://tfr.faa.gov/"
          />
          <ResourceCard
            title="FAA Traveler Information"
            description="Official FAA guidance for passengers including rights, safety tips, and travel updates."
            url="https://www.faa.gov/travelers"
          />
          <ResourceCard
            title="TSA Travel Tips"
            description="Airport security guidelines, prohibited items, and tips for a smooth screening experience."
            url="https://www.tsa.gov/travel/travel-tips"
          />
        </Section>

        <Section
          icon={<Globe className="w-6 h-6 text-green-500" />}
          title="Foreign & International Travel Preparedness"
          description="U.S. State Department resources to help you travel safely abroad and stay connected with embassy services."
        >
          <ResourceCard
            title="Travel Advisories"
            description="Check the latest safety and security conditions for countries worldwide before you travel."
            url="https://travel.state.gov/"
          />
          <ResourceCard
            title="Traveler Checklist"
            description="Official pre-departure checklist covering documents, health, finances, and safety planning."
            url="https://travel.state.gov/content/travel/en/international-travel/before-you-go/travelers-checklist.html"
          />
          <ResourceCard
            title="STEP Enrollment"
            description="Register with the Smart Traveler Enrollment Program to receive alerts and help in emergencies abroad."
            url="https://step.state.gov/"
          />
        </Section>

        <Section
          icon={<Zap className="w-6 h-6 text-orange-500" />}
          title="Infrastructure & Service Disruptions"
          description="Prepare for and respond to disruptions in essential services like power, water, and transportation."
        >
          <ResourceCard
            title="Power Outage Preparedness"
            description="Learn how to prepare for power outages and keep your family safe when the lights go out."
            url="https://www.ready.gov/power-outages"
          />
          <ResourceCard
            title="Drinking Water Advisories"
            description="CDC guidance on safe drinking water during emergencies and boil water notices."
            url="https://www.cdc.gov/healthywater/emergency/drinking/index.html"
          />
        </Section>

        <Section
          icon={<ClipboardList className="w-6 h-6 text-primary" />}
          title="General Preparedness Planning"
          description="Core resources from Ready.gov and FEMA to help you create a comprehensive emergency plan for your household."
        >
          <ResourceCard
            title="Make a Plan"
            description="Create a family emergency communication plan so everyone knows what to do in a crisis."
            url="https://www.ready.gov/plan"
          />
          <ResourceCard
            title="Build a Kit"
            description="Assemble emergency supplies to sustain your family for at least 72 hours after a disaster."
            url="https://www.ready.gov/kit"
          />
          <ResourceCard
            title="Ready.gov Main Site"
            description="Comprehensive federal resource for all-hazards emergency preparedness and planning."
            url="https://www.ready.gov/"
          />
        </Section>

        <Card className="bg-muted/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertTriangle className="w-5 h-5 text-muted-foreground" />
              Important Notes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>
              Get US Alerts is an independent informational website and is not an official government website. 
              We do not issue emergency instructions, evacuation orders, or public safety mandates.
            </p>
            <p>
              In emergencies, always follow guidance from local, state, and federal authorities including 
              emergency management offices, law enforcement, and agencies such as FEMA, NWS, and FAA.
            </p>
          </CardContent>
        </Card>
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
