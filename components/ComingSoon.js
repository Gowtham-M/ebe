import Reveal from "./Reveal";

/* An elegant placeholder panel for sections whose real content is on the way. */
export default function ComingSoon({ id, eyebrow, title, note }) {
  return (
    <section className="section coming" id={id}>
      <div className="container coming__inner">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="coming__title">{title}</h2>
          <p className="coming__note">{note}</p>
          <span className="coming__badge">Coming soon</span>
        </Reveal>
      </div>
    </section>
  );
}
