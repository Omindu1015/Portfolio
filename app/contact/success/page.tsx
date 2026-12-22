import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { MotionShell } from "@/components/MotionShell";
import { SiteHeader } from "@/components/SiteHeader";
import { siteLinks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Message sent",
  robots: { index: false, follow: false },
};

export default function ContactSuccessPage() {
  return (
    <MotionShell>
      <a className="skip-link" href="#main-content">
        Skip to confirmation
      </a>
      <SiteHeader current="contact" />
      <main className="contact-success" id="main-content">
        <span data-hero="support">Message received</span>
        <h1 data-hero="lead">Thank you for reaching out.</h1>
        <p data-hero="support">
          Your message has been submitted. I’ll use the email address you provided to reply.
        </p>
        <div className="contact-success__actions" data-hero="support">
          <Link className="button button--primary" href="/">
            Return home <ArrowIcon />
          </Link>
          <a className="text-link" href={siteLinks.email}>
            Email directly <ArrowIcon direction="up-right" />
          </a>
        </div>
      </main>
    </MotionShell>
  );
}
