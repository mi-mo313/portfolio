import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { TagList } from "@/components/tag-list";
import { Waves } from "@/components/waves";
import { caseStudies, findCaseStudy } from "@/content/case-studies";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const study = findCaseStudy((await params).slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    openGraph: { title: study.title, description: study.summary, url: `/work/${study.slug}` },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const study = findCaseStudy((await params).slug);
  if (!study) notFound();
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <article>
      <header className="hero">
        <div className="container-page hero-content pt-8 pb-32 sm:pt-10 sm:pb-36">
          <Link href="/#matterix" className="inline-flex min-h-11 items-center gap-2 font-medium hover:underline">
            <Icon name="back" />
            All Matterix work
          </Link>
          <h1 className="mt-6 max-w-[18ch] text-[clamp(38px,5.6vw,68px)] leading-[1.05] font-extrabold tracking-[-0.03em]">
            {study.title}
          </h1>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed sm:text-xl">{study.intro}</p>
        </div>
        <Waves short />
      </header>

      <div className="container-page pt-6 pb-20">
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
          {study.facts.map((fact) => (
            <div key={fact.label} className="flex flex-col-reverse justify-end border-t-2 border-primary pt-4">
              <dt className="text-base text-muted">{fact.label}</dt>
              <dd className="text-2xl font-bold tracking-tight">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16">
          {study.sections.map((section) => (
            <section
              key={section.heading}
              className="grid gap-5 border-t border-line py-10 lg:grid-cols-[1fr_1.9fr] lg:gap-12"
            >
              <h2 className="text-2xl tracking-tight sm:text-3xl">{section.heading}</h2>
              <div className="max-w-[68ch]">
                {section.intro && <p className="mb-5 text-lg font-medium">{section.intro}</p>}
                <ul className="list-disc space-y-3 pl-5 marker:text-primary">
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
          <section className="grid gap-5 border-t border-line py-10 lg:grid-cols-[1fr_1.9fr] lg:gap-12">
            <h2 className="text-2xl tracking-tight sm:text-3xl">Built with</h2>
            <TagList items={study.stack} label="Technologies" />
          </section>
        </div>

        <Link href={`/work/${next.slug}`} className="card card-link mt-6">
          <span className="text-base text-muted">Next</span>
          <span className="mt-1 flex items-center gap-3 text-2xl font-bold tracking-tight">
            {next.title}
            <Icon name="arrow" className="card-arrow size-6 text-primary" />
          </span>
        </Link>
      </div>
    </article>
  );
}
