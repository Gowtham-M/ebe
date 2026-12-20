import TopNav from "@/components/TopNav";

export const metadata = {
  title: "EBE — Privacy Policy",
  description: "How EBE (Elegant Built Environment) handles your information.",
};

export default function PrivacyPage() {
  return (
    <>
      <TopNav active="Privacy" />
      <div className="page">
        <div className="container legal">
          <span className="eyebrow">Legal</span>
          <h1>Privacy Policy</h1>
          <p className="legal__updated">Last updated: {new Date().getFullYear()}</p>

          <p className="lead">
            This is placeholder policy text. Replace it with your approved wording
            before launch — the structure below is ready to fill in.
          </p>

          <h2>1. Information we collect</h2>
          <p>
            When you contact us through the enquiry form we collect the details
            you provide — your name, email, company and message — solely to
            respond to your request.
          </p>

          <h2>2. How we use your information</h2>
          <p>
            We use your information to reply to enquiries, discuss potential
            projects and provide the services you ask for. We do not sell your
            personal data.
          </p>

          <h2>3. Cookies &amp; analytics</h2>
          <p>
            This site may use basic analytics to understand how visitors use it.
            You can disable cookies in your browser settings at any time.
          </p>

          <h2>4. Data retention</h2>
          <p>
            We keep enquiry correspondence only as long as needed to serve you,
            after which it is deleted.
          </p>

          <h2>5. Your rights</h2>
          <p>
            You may request access to, correction of, or deletion of your
            personal data at any time by emailing us.
          </p>

          <h2>6. Contact</h2>
          <p>
            Questions about this policy? Email{" "}
            <a href="mailto:office@ebe.co.in">office@ebe.co.in</a>.
          </p>

          <p className="legal__back">
            <a href="/home">← Back to home</a>
          </p>
        </div>
      </div>
    </>
  );
}
