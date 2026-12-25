import SitePage from "@/components/SitePage";
import { services } from "@/app/content";

export const metadata = { title: "EBE — Services" };

export default function ServicesPage() {
  return (
    <SitePage title="Services">
      <div className="content-panel__grid content-tiles">
        {Object.entries(services).map(([title, items]) => (
          <section className="content-tile" key={title}>
            <h2>{title}</h2>
            <ul>
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        ))}
      </div>
    </SitePage>
  );
}
