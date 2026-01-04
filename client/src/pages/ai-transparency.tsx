import { StaticPageLayout } from "@/components/StaticPageLayout";

export default function AITransparency() {
  return (
    <StaticPageLayout title="How Get US Alerts Uses AI">
      <p>
        Get US Alerts uses artificial intelligence tools to help make public alerts easier to understand — not to replace official government guidance.
      </p>
      <p className="text-lg font-medium">
        Our approach to AI is intentionally conservative and transparency-first.
      </p>

      <h2>What the AI Does</h2>
      <ul>
        <li>Explains public alerts in plain language</li>
        <li>Clarifies alert types, terminology, and sources</li>
        <li>Helps users navigate site features and preparedness resources</li>
        <li>Points users to official government links for authoritative information</li>
      </ul>

      <h2>What the AI Does Not Do</h2>
      <ul>
        <li>It does not issue emergency instructions or orders</li>
        <li>It does not predict future events or escalation</li>
        <li>It does not assess risk levels or likelihoods</li>
        <li>It does not replace official alerts from government agencies</li>
      </ul>

      <h2>How AI Responses Are Generated</h2>
      <p>AI explanations are grounded in:</p>
      <ul>
        <li>Official alert data displayed on this site</li>
        <li>Publicly available government resources</li>
        <li>Get US Alerts' preparedness and SMS information pages</li>
      </ul>
      <p>
        If information is not available or cannot be confirmed, the AI will say so.
      </p>

      <h2>Your Safety Comes First</h2>
      <p>In urgent situations, always rely on:</p>
      <ul>
        <li>Local emergency management authorities</li>
        <li>State and federal agencies</li>
        <li>Official government alert systems (such as NWS, FEMA, FAA)</li>
      </ul>
      <p>
        Get US Alerts is an independent informational service and is not a government website.
      </p>

      <h2>Our Commitment</h2>
      <p>We believe AI should:</p>
      <ul>
        <li>Reduce confusion, not increase anxiety</li>
        <li>Provide clarity, not speculation</li>
        <li>Support public understanding without amplifying fear</li>
      </ul>
      <p>
        If you ever notice an AI response that seems unclear or incorrect, we encourage feedback so we can improve responsibly.
      </p>
    </StaticPageLayout>
  );
}
