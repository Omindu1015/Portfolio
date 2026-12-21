import Link from "next/link";
import { siteLinks } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="OV/26 — Omindu Vivandith home">
        OV<span>/26</span>
      </Link>
      <nav aria-label="Primary navigation">
        <Link href="/#selected-work">Work</Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/#contact">Contact</Link>
        <a href={siteLinks.cv}>CV</a>
      </nav>
    </header>
  );
}
