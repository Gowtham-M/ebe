import SitePage from "@/components/SitePage";
import { approach, clientBase, focusAreas } from "@/app/content";
import styles from "./about.module.css";

export const metadata = { title: "EBE — About" };

export default function AboutPage() {
  return (
    <SitePage title="About">
      <div className={styles.tiles}>
        <div className={`${styles.tile} ${styles.intro}`}>
          <p>
            EBE is a humble, independent professional practice bringing together design excellence, commercial intelligence and technical expertise to improve the decisions that shape the complex, habitable built environment—turning them into clear, viable and deliverable strategies. Guided by responsible professional judgement, we help create outcomes that are practical, meaningful and enduring.
          </p>
        </div>

        <div className={styles.columns}>
          <div className={styles.stack}>
            <section className={styles.tile} aria-labelledby="about-people">
              <h2 id="about-people">People</h2>
              <p>Our people are naturally sensible about built environment with diverse skillset. We cultivate learning mindset in our work culture and enquiry is an everyday aspect.</p>
            </section>
            <section className={styles.tile} aria-labelledby="about-leadership">
              <h2 id="about-leadership">Leadership</h2>
              <p>Our leadership brings 15 years of real projects experiences from India, UK, USA, Middle east and Australia. Qualified with international accreditations and awards, our work explicitly speaks for itself.</p>
            </section>
            <section className={styles.tile} aria-labelledby="about-focus">
              <h2 id="about-focus">Focus Areas</h2>
              <ul>
                {focusAreas.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>

          <section className={`${styles.tile} ${styles.clients}`} aria-labelledby="about-clients">
            <h2 id="about-clients">Expected Client Base</h2>
            <ul>
              {clientBase.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </section>
        </div>

        <section className={`${styles.tile} ${styles.approach}`} aria-labelledby="about-approach">
          <h2 id="about-approach">Our Integrated Approach</h2>
          <dl>
            {approach.map(([title, description]) => (
              <div key={title} className={styles.principle}>
                <dt>{title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </SitePage>
  );
}
