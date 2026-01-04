import { StaticPageLayout } from "@/components/StaticPageLayout";

export default function FAQs() {
  return (
    <StaticPageLayout title="Frequently Asked Questions">
      <h2>Is Get US Alerts an official government website?</h2>
      <p>
        No. Get US Alerts is an independent service that aggregates information from official public sources. It is not operated by any government agency.
      </p>

      <h2>Where does the alert data come from?</h2>
      <p>Data is sourced from official public feeds, including:</p>
      <ul>
        <li>National Weather Service (NWS)</li>
        <li>Federal Aviation Administration (FAA)</li>
        <li>U.S. State Department</li>
        <li>International government travel advisory agencies</li>
      </ul>
      <p>Each data source is listed transparently on the site.</p>

      <h2>How often is the data updated?</h2>
      <p>
        Update frequency depends on the source. Most feeds are checked every few minutes, and update times are displayed on the site.
      </p>

      <h2>What does "airspace restriction" or "TFR" mean?</h2>
      <p>
        A Temporary Flight Restriction (TFR) is an FAA notice that restricts aircraft operations in a defined area for safety or security reasons. These are informational for the public and particularly relevant for pilots and travelers.
      </p>

      <h2>Does Get US Alerts tell me what to do in an emergency?</h2>
      <p>
        No. We provide information and explanations only. Always follow instructions from official emergency authorities.
      </p>

      <h2>Why do some sources show "errors" or delays?</h2>
      <p>
        Occasionally, official feeds may be unavailable or temporarily delayed. We display these statuses transparently rather than hiding them.
      </p>

      <h2>Is the site free to use?</h2>
      <p>
        Yes. Get US Alerts is free to access. Some pages may include advertisements or affiliate links to help support site operations.
      </p>

      <h2>Does the site use AI?</h2>
      <p>
        Some summaries or explanations may be generated using automated tools to help make alerts easier to understand. These do not replace official guidance.
      </p>

      <h2>How can I stay updated?</h2>
      <p>
        You can bookmark the site, check back regularly, or subscribe to our newsletter (if enabled) for summaries tailored to your area.
      </p>
    </StaticPageLayout>
  );
}
