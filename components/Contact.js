"use client";

import { useState } from "react";
import Reveal from "./Reveal";

/* Static hosting has no backend, so the form opens the visitor's mail client
   with a pre-filled enquiry. Swap this for a Formspree / Hostinger-mail
   endpoint later if you want server-side submission. */
const INBOX = "proposals@ebe.co.in";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "Brand strategy & identity",
    message: "",
  });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = `New enquiry — ${form.service}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Company: ${form.company}`,
      `Interested in: ${form.service}`,
      "",
      form.message,
    ].join("\n");
    const href = `mailto:${INBOX}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact__grid">
          <Reveal>
            <span className="eyebrow">Let&apos;s build</span>
            <p className="contact__big">
              Ready to make your next development <em>unmistakable?</em>
            </p>

            <div className="contact__detail">
              <div className="row">
                <div className="k">Phone</div>
                <div className="v">
                  <a href="tel:+917780626077">+91 7780 6260 77</a>
                </div>
              </div>
              <div className="row">
                <div className="k">Office</div>
                <div className="v">
                  <a href="mailto:office@ebe.co.in">office@ebe.co.in</a>
                </div>
              </div>
              <div className="row">
                <div className="k">Proposals</div>
                <div className="v">
                  <a href="mailto:proposals@ebe.co.in">proposals@ebe.co.in</a>
                </div>
              </div>
              <div className="row">
                <div className="k">Web</div>
                <div className="v">
                  <a href="https://www.ebe.co.in" target="_blank" rel="noopener noreferrer">
                    www.ebe.co.in
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            {sent ? (
              <div className="form__ok">
                Thanks — your mail client should be opening with the enquiry
                ready to send. If it didn&apos;t, email us directly at{" "}
                <a href={`mailto:${INBOX}`}>{INBOX}</a>.
              </div>
            ) : (
              <form className="form" onSubmit={onSubmit}>
                <div className="field--row">
                  <div className="field">
                    <label htmlFor="name">Name</label>
                    <input
                      id="name"
                      required
                      value={form.name}
                      onChange={update("name")}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={update("email")}
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="company">Company / Project</label>
                  <input
                    id="company"
                    value={form.company}
                    onChange={update("company")}
                    placeholder="e.g. Skyline Residences"
                  />
                </div>

                <div className="field">
                  <label htmlFor="service">What do you need?</label>
                  <select id="service" value={form.service} onChange={update("service")}>
                    <option>Brand strategy &amp; identity</option>
                    <option>3D visualization &amp; CGI</option>
                    <option>Graphic design &amp; collateral</option>
                    <option>Design consulting</option>
                    <option>End-to-end — the full brain</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="message">Tell us about it</label>
                  <textarea
                    id="message"
                    required
                    value={form.message}
                    onChange={update("message")}
                    placeholder="A few lines about the development and where you are in the process."
                  />
                </div>

                <button className="btn btn--solid" type="submit">
                  Send enquiry <span className="arr">→</span>
                </button>
                <p className="form__note">
                  We reply within two business days.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
