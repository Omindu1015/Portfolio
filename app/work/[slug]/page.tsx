import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon } from "@/components/ArrowIcon";
import { MotionShell } from "@/components/MotionShell";
import { SiteHeader } from "@/components/SiteHeader";
import { getProject, projects, siteLinks } from "@/lib/content";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <MotionShell>
      <a className="skip-link" href="#case-study">
        Skip to case study
      </a>
      <SiteHeader />
      <main className="case-study" id="case-study">
        <div className="case-nav">
          <Link href="/#selected-work">
            <ArrowIcon /> All selected work
          </Link>
          <span>{project.status} · {project.period}</span>
        </div>
        <header className="case-hero">
          <div data-case-overview>
            <h1 data-hero="lead">{project.title}</h1>
          </div>
          <p data-hero="support">{project.summary}</p>
        </header>
        <figure className="case-figure" data-hero="support">
          <div className="case-media" data-parallax>
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="100vw"
              quality={90}
            />
          </div>
          <figcaption>
            Conceptual visual created for this portfolio. It contains no proprietary interface,
            real customer data, or invented performance metrics.
          </figcaption>
        </figure>

        <section className="case-overview" aria-label="Case study overview">
          <div data-case-overview>
            <span>Context</span>
            <p>{project.context}</p>
          </div>
          <div data-case-overview>
            <span>Contribution</span>
            <p>{project.contribution}</p>
          </div>
          <div>
            <span>{project.status === "Ongoing" ? "Research direction" : "Result"}</span>
            <p>{project.result}</p>
          </div>
        </section>

        <section className="case-detail" aria-label="Case study details">
          <div className="case-stack" data-reveal>
            <h2>System notes</h2>
            <ul className="tag-list">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {project.proprietary && (
              <p className="redaction-note">
                Proprietary SLT UI is intentionally redacted. The visual above is a conceptual
                representation of the work area, not a reproduction of the product.
              </p>
            )}
          </div>
          <ol>
            {project.detail.map((item, index) => (
              <li key={item.title} data-case-detail>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="case-close" aria-labelledby="case-close-title">
          <h2 id="case-close-title" data-reveal>Want to discuss the work?</h2>
          <div data-reveal>
            <Link className="button button--primary" href="/contact/">
              Contact Omindu <ArrowIcon direction="up-right" />
            </Link>
            <a className="text-link" href={siteLinks.cv}>
              Open CV <ArrowIcon direction="up-right" />
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <span>© 2026 Omindu Vivandith</span>
        <Link href="/#selected-work">All work</Link>
      </footer>
    </MotionShell>
  );
}
