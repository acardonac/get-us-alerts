import { StaticPageLayout } from "@/components/StaticPageLayout";

export default function About() {
  return (
    <StaticPageLayout title="About Get US Alerts">
      <p>
        Get US Alerts is an independent, web-based platform designed to help people stay informed about public safety conditions across the United States, Puerto Rico, and U.S. territories.
      </p>
      <p>
        We aggregate alerts and advisories from official public government sources—including weather alerts, airspace restrictions, travel advisories, and international safety notices—and present them in a single, easy-to-navigate dashboard.
      </p>
      <p className="text-lg font-medium">
        Our goal is simple: clarity without panic.
      </p>
      <p>
        Public alerts are often fragmented across agencies and written in highly technical language. Get US Alerts brings these sources together and, where helpful, provides plain-language explanations to help users understand:
      </p>
      <ul>
        <li>what an alert is,</li>
        <li>who it may affect,</li>
        <li>and where to find official guidance.</li>
      </ul>

      <h2>What Get US Alerts is</h2>
      <ul>
        <li>An informational aggregation and monitoring service</li>
        <li>A transparency-focused dashboard showing alert sources and update times</li>
        <li>A preparedness-oriented resource to support public awareness</li>
      </ul>

      <h2>What Get US Alerts is not</h2>
      <ul>
        <li>Not a government website</li>
        <li>Not an emergency response service</li>
        <li>Not a replacement for official instructions from authorities</li>
      </ul>

      <p>
        For emergencies or urgent situations, always follow guidance from local, state, or federal emergency management agencies.
      </p>
    </StaticPageLayout>
  );
}
