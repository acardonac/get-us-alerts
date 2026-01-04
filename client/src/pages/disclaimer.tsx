import { StaticPageLayout } from "@/components/StaticPageLayout";

export default function Disclaimer() {
  return (
    <StaticPageLayout title="Disclaimer">
      <p>
        Get US Alerts is an independent informational website and is not affiliated with or endorsed by any government agency.
      </p>

      <h2>Important Notes</h2>
      <ul>
        <li>Alerts and advisories displayed on this site are sourced from publicly available official feeds.</li>
        <li>This site does not issue emergency instructions, evacuation orders, or public safety mandates.</li>
        <li>Any summaries or explanations are provided to improve clarity and may be generated using automated tools.</li>
      </ul>

      <h2>Always Rely on Official Sources</h2>
      <p>In emergencies, users should always follow instructions from:</p>
      <ul>
        <li>local emergency management offices,</li>
        <li>state authorities,</li>
        <li>federal agencies (such as NWS, FEMA, FAA),</li>
        <li>and other authorized officials.</li>
      </ul>

      <p>Use of this site is at your own discretion.</p>
    </StaticPageLayout>
  );
}
