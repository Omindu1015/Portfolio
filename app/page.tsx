import Image from "next/image";
import { ArrowIcon } from "@/components/ArrowIcon";
import { FieldMap } from "@/components/FieldMap";
import { MotionShell } from "@/components/MotionShell";
import { ProjectPlate } from "@/components/ProjectPlate";
import { SiteHeader } from "@/components/SiteHeader";
import { projects, siteLinks } from "@/lib/content";

export default function HomePage() {
  return (
    <MotionShell>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <FieldMap />
          <div className="hero-coordinates" aria-hidden="true">
            <span>COL / LK</span>
            <span>06.9271° N</span>
            <span>79.8612° E</span>
          </div>
          <div className="hero-content">
            <h1 id="hero-title" data-hero="lead">
              <span>Omindu Vivandith —</span>
              Full-stack developer building useful systems from interfaces to APIs.
            </h1>
            <p className="hero-intro" data-hero="support">
              Software Engineering undergraduate with 12 months of professional
              full-stack experience at Sri Lanka Telecom, now exploring GIS and
              machine learning through final-year research.
            </p>
            <div className="hero-actions" data-hero="support">
              <a className="button button--primary" href="#selected-work">
                View selected work <ArrowIcon direction="down" />
              </a>
              <a className="button button--line" href={siteLinks.cv}>
                Open CV <ArrowIcon direction="up-right" />
              </a>
            </div>
          </div>
          <div className="hero-rail" data-hero="support">
            <div>
              <span>Base</span>
              <strong>Colombo, Sri Lanka</strong>
            </div>
            <div>
              <span>Availability</span>
              <strong>Available for full-stack roles</strong>
            </div>
            <div className="hero-links" aria-label="Profile links">
              <a href={siteLinks.github} target="_blank" rel="noreferrer">
                GitHub <ArrowIcon direction="up-right" />
              </a>
              <a href={siteLinks.linkedIn} target="_blank" rel="noreferrer">
                LinkedIn <ArrowIcon direction="up-right" />
              </a>
              <a href={siteLinks.email}>Email <ArrowIcon direction="up-right" /></a>
            </div>
          </div>
        </section>

        <section className="work-intro" id="selected-work" aria-labelledby="work-title">
          <div className="margin-note" aria-hidden="true">
            Systems / research / applications
          </div>
          <div>
            <h2 id="work-title">Four systems, examined as working evidence.</h2>
            <p>
              Production delivery, ongoing research, mobile healthcare, and a complete
              booking workflow. Visuals are conceptual wherever genuine screenshots are
              unavailable or proprietary.
            </p>
          </div>
        </section>

        <section className="projects" aria-label="Selected projects">
          {projects.map((project, index) => (
            <ProjectPlate key={project.slug} project={project} index={index} />
          ))}
        </section>

        <section className="experience" id="experience" aria-labelledby="experience-title">
          <div className="experience-heading">
            <h2 id="experience-title">One year inside production systems.</h2>
            <p>
              Sri Lanka Telecom · Full Stack Developer Intern · Colombo
            </p>
          </div>
          <div className="timeline">
            <div className="timeline-axis" aria-hidden="true">
              <span>JUL 2025</span>
              <span>JUL 2026</span>
            </div>
            <ol>
              <li>
                <span>Build</span>
                <p>
                  Developed full-stack features with React, Node.js, Express, and MongoDB.
                </p>
              </li>
              <li>
                <span>Connect</span>
                <p>
                  Designed and integrated REST APIs for frontend and backend communication.
                </p>
              </li>
              <li>
                <span>Validate</span>
                <p>
                  Used Postman for API testing, response validation, and application debugging.
                </p>
              </li>
              <li>
                <span>Ship</span>
                <p>
                  Contributed to MySLT Dashboard and the Digital Queue Platform in Agile cycles.
                </p>
              </li>
              <li>
                <span>Extend</span>
                <p>
                  Developed a Python and PyQt desktop queue-management system for BOC.
                </p>
              </li>
              <li>
                <span>Collaborate</span>
                <p>
                  Worked with developers and QA using Git and GitHub for version control.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="profile" aria-labelledby="profile-title">
          <figure className="portrait-figure">
            <Image
              src="/images/omindu-vivandith-formal.png"
              alt="Omindu Vivandith wearing a black suit and tie against a light stone wall"
              width={1086}
              height={1448}
              sizes="(max-width: 767px) 100vw, 38vw"
              quality={90}
            />
            <figcaption>Omindu Vivandith · Colombo</figcaption>
          </figure>
          <div className="profile-copy">
            <h2 id="profile-title">A builder working across the stack.</h2>
            <p>
              I build web and mobile applications, connect interfaces to backend services,
              and debug the seams between them. My current research adds geospatial data and
              machine learning to that practice.
            </p>
            <div className="working-set">
              <h3>Working set</h3>
              <dl>
                <div>
                  <dt>Languages</dt>
                  <dd>Java, JavaScript, TypeScript, Python</dd>
                </div>
                <div>
                  <dt>Interfaces</dt>
                  <dd>React, Next.js, React Native, HTML, CSS</dd>
                </div>
                <div>
                  <dt>Services</dt>
                  <dd>Node.js, Express, Spring Boot, REST APIs</dd>
                </div>
                <div>
                  <dt>Data & tools</dt>
                  <dd>MongoDB, MySQL, Git, GitHub, Bitbucket, Postman, Docker</dd>
                </div>
              </dl>
            </div>
            <div className="education-note">
              <strong>BEng (Hons) Software Engineering</strong>
              <span>2023 — 2027 · GPA 3.2</span>
              <span>
                Informatics Institute of Technology, affiliated with the University of Westminster
              </span>
            </div>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-route" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div>
            <h2 id="contact-title">Have a useful system to build?</h2>
            <p>
              I’m available for full-stack opportunities and conversations with engineering teams.
            </p>
          </div>
          <div className="contact-actions">
            <a className="button button--paper" href={siteLinks.email}>
              Email Omindu <ArrowIcon direction="up-right" />
            </a>
            <a href={siteLinks.linkedIn} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={siteLinks.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={siteLinks.cv}>CV</a>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <span>© 2026 Omindu Vivandith</span>
        <span>Built in Colombo · Paper / ink / signal</span>
        <a href="#main-content">Back to top <ArrowIcon direction="up-right" /></a>
      </footer>
    </MotionShell>
  );
}
