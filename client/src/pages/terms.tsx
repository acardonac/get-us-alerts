import { StaticPageLayout } from "@/components/StaticPageLayout";

export default function Terms() {
  return (
    <StaticPageLayout title="Terms of Use">
      <p className="text-sm text-muted-foreground">Effective Date: January 2026</p>
      <p>By accessing or using Get US Alerts, you agree to the following terms.</p>

      <h2>1. Informational Use Only</h2>
      <p>
        Get US Alerts provides information for general awareness purposes only. We do not issue emergency orders, safety mandates, or official instructions.
      </p>

      <h2>2. No Warranties</h2>
      <p>
        While we strive to display accurate and timely information, Get US Alerts makes no guarantees regarding:
      </p>
      <ul>
        <li>completeness,</li>
        <li>accuracy,</li>
        <li>timeliness, or</li>
        <li>availability of alert data.</li>
      </ul>
      <p>
        Alert information originates from third-party public sources that may change, update, or experience outages.
      </p>

      <h2>3. No Reliance for Emergency Action</h2>
      <p>
        You agree not to rely solely on this site for emergency decision-making. Always consult official government communications and local authorities.
      </p>

      <h2>4. Acceptable Use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>misuse the site,</li>
        <li>attempt to interfere with its operation,</li>
        <li>scrape or republish data in a way that violates source terms,</li>
        <li>or use the site for unlawful purposes.</li>
      </ul>

      <h2>5. Intellectual Property</h2>
      <p>
        Site design, original content, and branding are the property of Get US Alerts. Alert data remains the property of the originating agencies.
      </p>

      <h2>6. Changes to These Terms</h2>
      <p>
        We may update these terms periodically. Continued use of the site constitutes acceptance of any updates.
      </p>
    </StaticPageLayout>
  );
}
