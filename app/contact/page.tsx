import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { MotionShell } from "@/components/MotionShell";
import { SiteHeader } from "@/components/SiteHeader";
import { siteLinks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Omindu Vivandith about full-stack software engineering opportunities and useful systems to build.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact Omindu Vivandith",
    description:
      "Start a conversation about full-stack software engineering opportunities and useful systems to build.",
    url: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <MotionShell>
      <a className="skip-link" href="#contact-form">
        Skip to contact form
      </a>
      <SiteHeader current="contact" />
      <main className="contact-page">
        <header className="contact-page__intro">
          <div data-hero="lead">
            <h1>Start with a useful conversation.</h1>
          </div>
          <div className="contact-page__lead" data-hero="support">
            <p>
              I’m available for full-stack opportunities and conversations with engineering
              teams. Send a message here, or reach me directly by phone or email.
            </p>
            <dl className="contact-directory">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={siteLinks.email}>{siteLinks.emailLabel}</a>
                </dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href={siteLinks.phone}>{siteLinks.phoneLabel}</a>
                </dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>Colombo, Sri Lanka</dd>
              </div>
            </dl>
          </div>
        </header>

        <section className="contact-form-section" aria-labelledby="contact-form-title">
          <div className="contact-form-note" data-reveal>
            <span>Message route</span>
            <h2 id="contact-form-title">Tell me what you’re building.</h2>
            <p id="contact-form-help">
              Share the role, project, or problem you would like to discuss. Required fields are
              marked with an asterisk.
            </p>
          </div>

          <form
            className="contact-form"
            id="contact-form"
            aria-describedby="contact-form-help"
            name="contact"
            method="POST"
            action="/contact/success/"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            data-reveal
          >
            <input type="hidden" name="form-name" value="contact" />
            <input
              type="hidden"
              name="subject"
              value="New portfolio message from %{formName}"
              data-remove-prefix
            />
            <p className="form-honeypot" hidden>
              <label>
                Do not fill this out if you are human
                <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <div className="form-row">
              <label htmlFor="name">Name *</label>
              <input id="name" name="name" type="text" autoComplete="name" required />
            </div>

            <div className="form-row">
              <label htmlFor="email">Email *</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
            </div>

            <div className="form-row">
              <label htmlFor="organisation">Organisation</label>
              <input
                id="organisation"
                name="organisation"
                type="text"
                autoComplete="organization"
              />
            </div>

            <div className="form-row">
              <label htmlFor="subject">Subject *</label>
              <input id="subject" name="topic" type="text" required />
            </div>

            <div className="form-row form-row--message">
              <label htmlFor="message">Message *</label>
              <textarea id="message" name="message" rows={7} required />
            </div>

            <div className="form-submit">
              <button className="button button--primary" type="submit">
                Send message <ArrowIcon direction="up-right" />
              </button>
              <p>
                Prefer your own email app? <a href={siteLinks.email}>Email me directly</a>.
              </p>
            </div>
          </form>
        </section>
      </main>
      <footer className="site-footer">
        <span>© 2026 Omindu Vivandith</span>
        <span>Colombo · Sri Lanka</span>
        <Link href="/">Return home</Link>
      </footer>
    </MotionShell>
  );
}
