import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Info, Code2, ImageOff } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { PageHero } from '@/components/PageHero';
import { ClosingCta } from '@/components/ClosingCta';
import { projects, type PortfolioProject } from '@/data/site';

function ProjectArtwork({ slug }: { slug: string }) {
  return (
    <div className="relative flex h-48 items-center justify-center overflow-hidden bg-navy-900">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(#F7F8FA 1px, transparent 1px), linear-gradient(90deg, #F7F8FA 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        aria-hidden="true"
      />
      {slug === 'asset-management-saas' && (
        <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true" className="relative text-copper-400">
          <rect x="14" y="18" width="68" height="58" rx="4" fill="none" stroke="currentColor" strokeWidth="3" />
          <line x1="14" y1="34" x2="82" y2="34" stroke="currentColor" strokeWidth="3" />
          <circle cx="24" cy="26" r="2.5" fill="currentColor" />
          <circle cx="34" cy="26" r="2.5" fill="currentColor" />
          <rect x="24" y="44" width="18" height="22" fill="currentColor" opacity="0.5" />
          <rect x="50" y="52" width="22" height="14" fill="currentColor" opacity="0.8" />
        </svg>
      )}
      {slug === 'custom-business-applications' && (
        <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true" className="relative text-copper-400">
          <rect x="20" y="16" width="56" height="38" rx="4" fill="none" stroke="currentColor" strokeWidth="3" />
          <line x1="40" y1="64" x2="56" y2="64" stroke="currentColor" strokeWidth="3" />
          <line x1="48" y1="54" x2="48" y2="64" stroke="currentColor" strokeWidth="3" />
          <line x1="30" y1="32" x2="66" y2="32" stroke="currentColor" strokeWidth="2.5" opacity="0.6" />
          <line x1="30" y1="41" x2="54" y2="41" stroke="currentColor" strokeWidth="2.5" opacity="0.6" />
          <rect x="14" y="74" width="68" height="8" rx="3" fill="currentColor" opacity="0.5" />
        </svg>
      )}
      {slug === 'game-development-projects' && (
        <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true" className="relative text-copper-400">
          <path
            d="M30 32 L14 48 L30 64 M66 32 L82 48 L66 64 M56 24 L40 72"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="78" cy="74" r="5" fill="#D97835" />
        </svg>
      )}
    </div>
  );
}

function StatusBadge({ project }: { project: PortfolioProject }) {
  const featured = project.status === 'featured';
  return (
    <span
      className={`absolute left-4 top-4 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider ${
        featured ? 'bg-copper-400 text-white' : 'bg-navy-900/70 text-white/80'
      }`}
    >
      {project.statusLabel}
    </span>
  );
}

function ProjectCard({ project }: { project: PortfolioProject }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <article className="card-light grid overflow-hidden lg:grid-cols-12">
      <div className="relative lg:col-span-4">
        <StatusBadge project={project} />
        <ProjectArtwork slug={project.slug} />
      </div>
      <div className="flex flex-1 flex-col p-8 lg:col-span-8 lg:p-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate">
          {project.category}
        </p>
        <h2 className="mt-2 text-xl font-bold text-navy-900 sm:text-2xl">{project.title}</h2>
        <p className="mt-4 max-w-2xl text-sm leading-[1.7] text-slate">{project.description}</p>

        {expanded && project.longDescription && (
          <div className="mt-5 border-l-2 border-copper-400 bg-lightgrey/50 p-5">
            <p className="text-sm leading-[1.7] text-slate">{project.longDescription}</p>
            <div className="mt-4 flex items-start gap-2 text-xs text-slate">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                Screenshots and demonstrated outcomes will be published here as material is
                approved for release.
              </span>
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs font-medium text-slate">
              <ImageOff className="h-3.5 w-3.5" aria-hidden="true" />
              Placeholder — visuals pending release approval
            </div>
          </div>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="flex items-center gap-1 border border-lightgrey bg-warmwhite px-2.5 py-1 text-xs font-medium text-navy-900"
              >
                <Code2 className="h-3 w-3 text-copper-500" aria-hidden="true" />
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-7 flex flex-1 items-end justify-between gap-4">
          {project.longDescription ? (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 border-b border-copper-400 pb-0.5 text-sm font-semibold text-navy-900 transition-colors hover:text-copper-500"
            >
              {expanded ? 'Hide case study' : 'Read case study'}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          ) : (
            <span />
          )}
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-copper-500 transition-colors hover:text-copper-600"
          >
            Enquire
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function PortfolioPage() {
  return (
    <Layout
      title="Portfolio | En Choate Technologies"
      description="Featured and conceptual work from En Choate Technologies: asset management SaaS, custom business applications and game development projects."
      path="/portfolio"
    >
      <PageHero
        eyebrow="Our Portfolio"
        title="Work We're Building."
        intro="A look at our featured platform, representative custom application work and specialised interactive software. Entries are clearly labelled where detail is still to be published."
      />

      <section className="bg-warmwhite">
        <div className="container-content py-16 sm:py-24">
          <div className="mb-12 flex items-start gap-4 border-l-2 border-copper-400 bg-lightgrey/50 p-6">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-copper-500" aria-hidden="true" />
            <p className="text-sm leading-[1.7] text-slate">
              Entries marked <strong className="font-semibold text-navy-900">Featured Project</strong>{' '}
              describe our own product work. Entries marked{' '}
              <strong className="font-semibold text-navy-900">Representative Example</strong> or{' '}
              <strong className="font-semibold text-navy-900">Placeholder</strong> illustrate the
              kind of work we undertake; client engagements remain confidential until cleared for
              publication.
            </p>
          </div>
          <div className="space-y-8">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <div className="mt-14 border-t border-lightgrey pt-12 text-center">
            <h2 className="text-lg font-bold text-navy-900">More work is on the way.</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-[1.7] text-slate">
              This portfolio is structured so new projects can be added easily as they are cleared
              for publication. If you would like to see a specific kind of engagement demonstrated,
              ask us.
            </p>
          </div>
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}
