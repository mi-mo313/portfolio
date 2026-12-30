import Link from "next/link";
import { CopyButton } from "@/components/copy-button";
import { FeatureTable } from "@/components/feature-table";
import { HeroArt } from "@/components/hero-art";
import { Icon } from "@/components/icons";
import { TagList } from "@/components/tag-list";
import { Waves } from "@/components/waves";
import { caseStudies } from "@/content/case-studies";
import { contacts, earlierWork, principles, projects, skillGroups, timeline } from "@/content/profile";

function Hero() {
  return (
    <section className="hero">
      <div className="container-page hero-content grid items-center gap-10 pt-14 pb-40 md:grid-cols-[1.15fr_1fr] md:pt-16 md:pb-44">
        <div>
          <h1 className="text-[clamp(44px,6.4vw,84px)] leading-[1.02] font-extrabold tracking-[-0.035em]">
            Mohammad Almasri
          </h1>
          <p className="mt-6 max-w-[34ch] text-xl leading-snug font-medium sm:text-2xl">
            Software engineer. I build web and mobile apps, and I am rebuilding the platform a school runs on.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#matterix" className="button button-inverse">
              <span>See the Matterix work</span>
            </a>
            <a href="#contact" className="button button-outline-inverse">
              <span>Contact me</span>
            </a>
          </div>
        </div>
        <HeroArt />
      </div>
      <Waves />
    </section>
  );
}

function MatterixWork() {
  return (
    <section id="matterix" className="section">
      <div className="container-page">
        <h2 className="section-title">Rebuilding Matterix</h2>
        <div className="section-lead space-y-4">
          <p>
            <a href="https://www.matterix.no" className="text-link">
              Matterix
            </a>{" "}
            is an online school. I work there as a frontend engineer, and since October 2026 I have been building the
            applications that will replace its current front end: a web app, a mobile app, the editor inside them and
            the code they share.
          </p>
          <p>
            The new apps run in a test environment and are not live for users yet. The current site stays in place
            until the new one is ready.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {caseStudies.map((study) => (
            <li key={study.slug}>
              <Link href={`/work/${study.slug}`} className="card card-link">
                <h3 className="text-2xl tracking-tight">{study.title}</h3>
                <p className="mt-3 mb-8 text-base leading-relaxed text-muted">{study.summary}</p>
                <Icon name="arrow" className="card-arrow mt-auto size-6 text-primary" />
              </Link>
            </li>
          ))}
        </ul>
        <h3 className="mt-20 text-3xl tracking-tight">Before the rebuild</h3>
        <p className="section-lead">What I built on the platform that is in use today.</p>
        <dl className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {earlierWork.map((work) => (
            <div key={work.title} className="border-t border-line pt-5">
              <dt className="text-xl font-bold">{work.title}</dt>
              <dd className="mt-2 text-muted">{work.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="section border-y border-line bg-surface">
      <div className="container-page">
        <h2 className="section-title">Every feature, on web and phone</h2>
        <p className="section-lead">
          What I have built in the new Matterix apps. Both follow the same business rules, and each screen is designed
          for where it is used.
        </p>
        <FeatureTable />
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container-page">
        <h2 className="section-title">Projects of my own</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title} className="card flex flex-col p-7 sm:p-9">
              <h3 className="text-3xl tracking-tight">{project.title}</h3>
              <p className="mt-1 font-medium text-secondary">{project.role}</p>
              <p className="mt-5">{project.description}</p>
              <ul className="mt-5 mb-7 list-disc space-y-2 pl-5 text-muted marker:text-primary">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="mt-auto">
                <TagList items={project.stack} label={`${project.title} technologies`} />
                {project.website && (
                  <a href={project.website.href} className="button button-secondary mt-7">
                    <span>{project.website.label}</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Principles() {
  return (
    <section className="bg-secondary-soft">
      <div className="container-page section">
        <h2 className="section-title">How I work</h2>
        <blockquote className="mt-6 max-w-[46ch] text-2xl leading-snug font-medium">
          Good software is not just code that works. It is code that someone else can understand, maintain and build on.
        </blockquote>
        <dl className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2">
          {principles.map((principle) => (
            <div key={principle.title}>
              <dt className="text-xl font-bold">{principle.title}</dt>
              <dd className="mt-2 max-w-[52ch]">{principle.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-page">
        <h2 className="section-title">Skills</h2>
        <dl className="mt-10">
          {skillGroups.map((group) => (
            <div key={group.title} className="grid gap-3 border-t border-line py-6 md:grid-cols-[260px_1fr]">
              <dt className="text-xl font-bold">{group.title}</dt>
              <dd>
                <TagList items={group.skills} label={group.title} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Timeline() {
  return (
    <section id="timeline" className="section border-t border-line">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.7fr]">
        <h2 className="section-title">How I got here</h2>
        <ol className="timeline">
          {timeline.map((event) => (
            <li key={event.title}>
              <p className="text-base font-medium text-secondary">{event.period}</p>
              <h3 className="mt-1 text-xl">{event.title}</h3>
              <p className="mt-2 max-w-[60ch] text-muted">{event.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section border-t border-line bg-surface">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <h2 className="section-title">Contact</h2>
          <p className="section-lead">Call me, or read my code on GitHub.</p>
        </div>
        <dl>
          {contacts.map((contact) => (
            <div key={contact.label} className="flex items-center justify-between gap-4 border-t border-line py-5">
              <div className="min-w-0">
                <dt className="text-base text-muted">{contact.label}</dt>
                <dd>
                  <a href={contact.href} className="text-link text-xl break-words">
                    {contact.value}
                  </a>
                </dd>
              </div>
              <CopyButton value={contact.value} label={contact.label} />
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <MatterixWork />
      <Features />
      <Projects />
      <Principles />
      <Skills />
      <Timeline />
      <Contact />
    </>
  );
}
