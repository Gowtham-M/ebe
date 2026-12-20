import Contact from "@/components/Contact";
import HScroll from "@/components/HScroll";
import TopNav from "@/components/TopNav";
import VideoHome from "@/components/VideoHome";
import ComingSoon from "@/components/ComingSoon";

export const metadata = {
  title: "EBE — Home",
  description:
    "EBE (Elegant Built Environment) — brand strategy, identity and cinematic 3D visualization for real estate builders.",
};

export default function HomePage() {
  return (
    <>
      <TopNav active="Home" />
      <HScroll>
        {/* Panel 1 — cinematic video home */}
        <VideoHome />

        {/* STUDIO — placeholder */}
        <ComingSoon
          id="intro"
          eyebrow="The Studio"
          title={
            <>
              We&apos;re putting our <em>story</em> into words.
            </>
          }
          note="The studio chapter is being written — our philosophy, the people, and the thinking behind the brand. Back shortly."
        />

        {/* SERVICES — placeholder */}
        <ComingSoon
          id="services"
          eyebrow="What we do"
          title={
            <>
              The full menu is in the <em>making</em>.
            </>
          }
          note="Brand strategy, 3D visualization, graphic design and consulting — laid out in detail, case by case. Launching soon."
        />

        {/* WORK — placeholder */}
        <ComingSoon
          id="work"
          eyebrow="Selected work"
          title={
            <>
              The first environments, <em>unveiled soon</em>.
            </>
          }
          note="A curated portfolio of the places we&apos;ve shaped is on its way. Watch this space."
        />

        <Contact />

        {/* FOOTER */}
        <footer className="footer" id="footer">
          <div className="container">
            <div className="footer__top">
              <div className="footer__brand">
                <div className="name">EBE</div>
                <p>
                  Elegant Built Environment — the strategic design partner behind
                  real estate builders.
                </p>
              </div>
              <div className="footer__cols">
                <div className="footer__col">
                  <h4>Studio</h4>
                  <ul>
                    <li><a href="#intro">About</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#work">Work</a></li>
                  </ul>
                </div>
                <div className="footer__col">
                  <h4>Connect</h4>
                  <ul>
                    <li><a href="mailto:office@ebe.co.in">office@ebe.co.in</a></li>
                    <li><a href="tel:+917780626077">+91 7780 6260 77</a></li>
                    <li><a href="https://www.ebe.co.in" target="_blank" rel="noopener noreferrer">www.ebe.co.in</a></li>
                  </ul>
                </div>
                <div className="footer__col">
                  <h4>More</h4>
                  <ul>
                    <li><a href="#contact">Enquire</a></li>
                    <li><a href="/privacy">Privacy</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="footer__bottom">
              <span>© {new Date().getFullYear()} EBE — Elegant Built Environment.</span>
              <span>Strategy · Branding · 3D · Graphic design</span>
            </div>
          </div>
        </footer>
      </HScroll>
    </>
  );
}
