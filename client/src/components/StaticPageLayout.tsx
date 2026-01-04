import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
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
                Back to Dashboard
              </Button>
            </Link>
            <Link href="/">
              <img 
                src={logoImage} 
                alt="Get US Alerts" 
                className="h-20 w-auto" 
                data-testid="img-logo"
              />
            </Link>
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
