import { StaticPageLayout } from "@/components/StaticPageLayout";

export default function Privacy() {
  return (
    <StaticPageLayout title="Privacy Policy">
      <p className="text-sm text-muted-foreground">Effective Date: January 2026</p>
      <p>Get US Alerts respects user privacy and is designed to operate with minimal data collection.</p>

      <h2>Information We Collect</h2>
      <p>We may collect:</p>
      <ul>
        <li>basic, non-identifying usage data (e.g., page views, aggregate analytics),</li>
        <li>voluntarily provided information (such as email addresses for newsletters, if enabled).</li>
      </ul>
      <p>We do not require user accounts to access the site.</p>

      <h2>Information We Do Not Collect</h2>
      <p>We do not:</p>
      <ul>
        <li>collect precise location data,</li>
        <li>sell personal information,</li>
        <li>track users across unrelated websites,</li>
        <li>or access device data beyond standard web analytics.</li>
      </ul>

      <h2>Cookies & Analytics</h2>
      <p>We may use cookies or similar technologies to:</p>
      <ul>
        <li>understand site usage,</li>
        <li>improve performance,</li>
        <li>support advertising or analytics tools (e.g., Google AdSense).</li>
      </ul>
      <p>You can control cookies through your browser settings.</p>

      <h2>Third-Party Services</h2>
      <p>
        Some features may rely on third-party services (e.g., analytics, email delivery). These providers are governed by their own privacy policies.
      </p>

      <h2>Data Security</h2>
      <p>
        We take reasonable measures to protect information, but no online system is completely secure.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this policy as features evolve. Any updates will be posted on this page.
      </p>
    </StaticPageLayout>
  );
}
