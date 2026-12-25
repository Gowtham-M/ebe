import Image from "next/image";
import SitePage from "@/components/SitePage";

export const metadata = { title: "EBE — Insights" };

export default function InsightsPage() {
  return (
    <SitePage title="Insights">
      <h2>News &amp; Events</h2>
      <div className="content-panel__news">
        <figure className="content-panel__event">
          <Image
            src="/insights/iia-consensus-panel.jpeg"
            width={733}
            height={489}
            alt="Panel discussion hosted by the Indian Institute of Architects Telangana Chapter"
          />
          <figcaption>
            <p><time dateTime="2026-12-07">07.12.2026</time> - Peer participation for consensus on G.O. 168 building regulation by Indian Institute of Architects review representation to Telangana Government.</p>
          </figcaption>
        </figure>
        <figure className="content-panel__event">
          <Image
            src="/project-images/Isro%27s%20NRSC.jpg"
            width={3704}
            height={1200}
            alt="Group photo of event participants outside ISRO’s National Remote Sensing Centre"
          />
          <figcaption>
            <p>
              <time dateTime="2026-12-16">16</time>-<time dateTime="2026-12-18">18.12.2026</time>
              <br />
              An incredible learning experience from 30+ scientists and core developers at ISRO’s NRSC on Indian Geospatial intelligence and data science capabilities.
            </p>
          </figcaption>
        </figure>
      </div>
      <h2 className="content-panel__approach">Publications</h2>
    </SitePage>
  );
}
