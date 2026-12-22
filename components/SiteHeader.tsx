import Link from "next/link";
import { siteLinks } from "@/lib/content";

export function SiteHeader({ current }: { current?: "contact" }) {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="OV/26 — Omindu Vivandith home">
        OV<span>/26</span>
      </Link>
      <nav aria-label="Primary navigation">
        <Link className="nav-projects" href="/#selected-work">
          Projects <span>04</span>
        </Link>
        <Link href="/#experience">Experience</Link>
        <Link href="/contact/" aria-current={current === "contact" ? "page" : undefined}>
          Contact
        </Link>
        <a href={siteLinks.cv}>CV</a>
      </nav>
    </header>
  );
}
