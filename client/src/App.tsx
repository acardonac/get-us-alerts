import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ChatProvider } from "@/contexts/ChatContext";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import About from "@/pages/about";
import Terms from "@/pages/terms";
import Privacy from "@/pages/privacy";
import Disclaimer from "@/pages/disclaimer";
import FAQs from "@/pages/faqs";
import PreparednessTools from "@/pages/preparedness-tools";
import SMSAlerts from "@/pages/sms-alerts";
import AITransparency from "@/pages/ai-transparency";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/about" component={About} />
      <Route path="/terms" component={Terms} />
      <Route path="/privacy" component={Privacy} />
      <Route path="/disclaimer" component={Disclaimer} />
      <Route path="/faqs" component={FAQs} />
      <Route path="/preparedness-tools" component={PreparednessTools} />
      <Route path="/sms-alerts" component={SMSAlerts} />
      <Route path="/ai-transparency" component={AITransparency} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ChatProvider>
          <Toaster />
          <Router />
        </ChatProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
