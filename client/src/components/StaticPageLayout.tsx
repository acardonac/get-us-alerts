import { Link } from "wouter";
import { ArrowLeft, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import logoImage from "@assets/getusalerts-logo_1767495575571.png";

interface StaticPageLayoutProps {
  title: string;
  children: React.ReactNode;
}

export function StaticPageLayout({ title, children }: StaticPageLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 py-4">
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
                  data-testid="img-logo"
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

      <main className="max-w-4xl mx-auto px-4 lg:px-8 py-8">
        <h1 className="text-2xl font-semibold mb-6" data-testid="text-page-title">{title}</h1>
        <div className="prose prose-sm dark:prose-invert max-w-none">
          {children}
        </div>
      </main>

      <footer className="border-t mt-12">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 py-6">
          <p className="text-xs text-muted-foreground text-center">
            Get US Alerts is an independent informational website and is not affiliated with or endorsed by any U.S. government agency.
          </p>
        </div>
      </footer>
    </div>
  );
}
