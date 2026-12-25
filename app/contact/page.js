import Contact from "@/components/Contact";
import SitePage from "@/components/SitePage";

export const metadata = { title: "EBE — Contact" };

export default function ContactPage() {
  return (
    <SitePage active="Contact" className="page contact-page">
      <Contact />
    </SitePage>
  );
}
