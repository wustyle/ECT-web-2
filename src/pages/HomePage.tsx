import { Link } from 'react-router-dom';
import { ArrowRight, Check, CircleDot, Wrench, TrendingUp, ShieldCheck } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { ClosingCta } from '@/components/ClosingCta';
import { projects, services } from '@/data/site';

function SectionHeading({
  eyebrow,
  title,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2
        className={`mt-5 text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

const whyItems = [
  {
    icon: Wrench,
    title: 'Engineering-led approach',
    text: 'We focus on sound technical foundations and maintainable software.',
  },
  {
    icon: CircleDot,
    title: 'Business-focused solutions',
    text: 'Technology should solve real operational problems.',
  },
  {
    icon: TrendingUp,
    title: 'Flexible development',
    text: 'We work on both specialised projects and broader software solutions.',
  },
  {
    icon: ShieldCheck,
    title: 'End-to-end capabilities',
    text: 'From initial requirements to implementation and deployment.',
  },
  {
    icon: Check,
    title: 'Long-term thinking',
    text: 'We value maintainability, scalability and sustainable solutions.',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Discover',
    text: 'Understand the organisation, its requirements and challenges.',
  },
  {
    number: '02',
    title: 'Design',
    text: 'Develop the technical architecture and solution approach.',
  },
  {
    number: '03',
    title: 'Engineer',
    text: 'Implement, test and refine the software.',
  },
  {
    number: '04',
    title: 'Deliver',
    text: 'Deploy the solution and support its continued development.',
  },
];

function HeroIllustration() {
  return (
    <div
      className="relative mx-auto w-full max-w-[280px] sm:max-w-md lg:max-w-lg"
      role="img"
      aria-label="Abstract illustration of connected software systems and data architecture"
    >
      <svg viewBox="0 0 480 440" className="w-full" aria-hidden="true">
        {/* grid */}
        <g opacity="0.08" stroke="#F7F8FA">
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 48} y1="0" x2={i * 48} y2="440" strokeWidth="1" />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 48} x2="480" y2={i * 48} strokeWidth="1" />
          ))}
        </g>

        {/* connections */}
        <g stroke="#D97835" strokeWidth="1.5" opacity="0.7" fill="none">
          <path d="M110 110 L240 60 L370 130" />
          <path d="M110 110 L240 220 L370 130" />
          <path d="M110 330 L240 220" />
          <path d="M370 130 L400 260 L240 340" />
          <path d="M110 110 L110 330" opacity="0.4" />
          <path d="M240 220 L400 260" opacity="0.4" />
        </g>

        {/* nodes */}
        <g>
          <rect x="80" y="90" width="60" height="40" rx="4" fill="#1B2A40" stroke="#F7F8FA" strokeOpacity="0.3" />
          <text x="110" y="114" textAnchor="middle" fill="#F7F8FA" fontSize="11" fontFamily="monospace">&lt;/&gt;</text>

          <rect x="210" y="40" width="60" height="40" rx="4" fill="#D97835" />
          <circle cx="240" cy="60" r="9" fill="none" stroke="#fff" strokeWidth="2" />
          <circle cx="240" cy="60" r="3" fill="#fff" />

          <rect x="340" y="110" width="60" height="40" rx="4" fill="#1B2A40" stroke="#F7F8FA" strokeOpacity="0.3" />
          <g stroke="#F7F8FA" strokeWidth="2">
            <line x1="352" y1="126" x2="388" y2="126" />
            <line x1="352" y1="134" x2="378" y2="134" />
          </g>
          <rect x="356" y="138" width="28" height="6" fill="#D97835" />

          <rect x="210" y="200" width="60" height="40" rx="4" fill="#1B2A40" stroke="#D97835" />
          <g fill="#F7F8FA">
            <rect x="222" y="212" width="10" height="16" />
            <rect x="236" y="206" width="10" height="22" />
            <rect x="250" y="216" width="10" height="12" />
          </g>

          <rect x="80" y="310" width="60" height="40" rx="4" fill="#1B2A40" stroke="#F7F8FA" strokeOpacity="0.3" />
          <g fill="#F7F8FA" fontSize="12" fontFamily="monospace">
            <text x="92" y="330">01</text>
            <text x="110" y="330" fill="#D97835">10</text>
          </g>

          <rect x="370" y="240" width="60" height="40" rx="4" fill="#1B2A40" stroke="#F7F8FA" strokeOpacity="0.3" />
          <circle cx="400" cy="260" r="10" fill="none" stroke="#F7F8FA" strokeWidth="2" />
          <path d="M395 260 l4 4 l7 -8" fill="none" stroke="#D97835" strokeWidth="2" />

          <rect x="210" y="320" width="60" height="40" rx="4" fill="#D97835" opacity="0.9" />
          <g stroke="#fff" strokeWidth="2" fill="none">
            <ellipse cx="240" cy="334" rx="14" ry="5" />
            <path d="M226 334 v12 c0 3 6.5 5 14 5 s14 -2 14 -5 v-12" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default function HomePage() {
  return (
    <Layout
      title="En Choate Technologies | Software Engineering, Trinidad and Tobago"
      description="From custom business applications to complex software architectures, we engineer technology solutions that help organisations work smarter, operate efficiently and grow confidently."
      path="/"
    >
      {/* Hero */}
      <section className="section-dark relative overflow-hidden">
        <div
          className="grid-overlay pointer-events-none absolute inset-0 opacity-[0.06]"
          aria-hidden="true"
        />
        <div className="container-content relative grid items-center gap-14 py-16 sm:gap-16 sm:py-24 lg:grid-cols-12 lg:py-28">
          <div className="animate-fade-up lg:col-span-7">
            <p className="eyebrow">Software Engineering · Trinidad and Tobago</p>
            <h1 className="mt-7 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl sm:leading-[1.05] lg:text-6xl xl:text-[4.2rem]">
              Engineering Software.
              <span className="mt-1 block text-copper-400">Empowering Businesses.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:mt-8 sm:text-lg">
              From custom business applications to complex software architectures, we engineer
              technology solutions that help organisations work smarter, operate efficiently and
              grow confidently.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:mt-10 sm:flex-row">
              <Link to="/contact" className="btn-primary w-full sm:w-auto">
                Discuss a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/services" className="btn-secondary w-full sm:w-auto">
                Explore Our Services
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroIllustration />
          </div>
        </div>
        <div className="relative h-px bg-white/10" aria-hidden="true">
          <div className="absolute inset-y-0 left-0 w-40 bg-copper-400" />
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-warmwhite">
        <div className="container-content grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Who We Are</p>
            <h2 className="mt-5 text-3xl font-bold leading-[1.15] tracking-tight text-navy-900 sm:text-4xl">
              Technology Built Around Your Business.
            </h2>
          </div>
          <div className="space-y-6 text-base leading-[1.7] text-slate lg:col-span-7 lg:pt-2">
            <p className="border-l-2 border-copper-400 pl-5 text-lg font-medium leading-[1.6] text-navy-900 sm:pl-6">
              Every organisation has unique challenges. We work to understand those challenges and
              develop software solutions that address real operational needs.
            </p>
            <p className="pl-5 sm:pl-6">
              Whether you require an entirely new application, improvements to an existing system
              or specialised technical expertise, En Choate Technologies brings engineering and
              problem-solving together.
            </p>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="bg-lightgrey/50">
        <div className="container-content py-20 sm:py-28">
          <SectionHeading
            eyebrow="What We Do"
            title="Capabilities Across the Full Software Lifecycle."
          />
          <div className="mt-10 grid gap-px border border-lightgrey bg-lightgrey sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                to={`/services#${service.slug}`}
                className="group flex flex-col bg-warmwhite p-6 transition-colors duration-200 hover:bg-white sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <service.icon className="h-7 w-7 text-copper-500" aria-hidden="true" />
                  <span className="text-xs font-bold text-slate-light/70 transition-colors group-hover:text-copper-500">
                    {String(services.indexOf(service) + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-navy-900">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-[1.65] text-slate">{service.short}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-copper-500">
                  Learn more
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section-dark">
        <div className="container-content py-20 sm:py-28">
          <SectionHeading
            eyebrow="Why En Choate Technologies"
            title="Why Choose En Choate Technologies?"
            dark
          />
          <ul className="mt-10 grid gap-x-10 gap-y-12 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {whyItems.map((item) => (
              <li key={item.title} className="border-t border-white/15 pt-7">
                <item.icon className="h-6 w-6 text-copper-400" aria-hidden="true" />
                <h3 className="mt-5 font-bold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-white/60">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured projects */}
      <section className="bg-warmwhite">
        <div className="container-content py-16 sm:py-28">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading eyebrow="Our Work" title="Featured Projects." />
            <Link
              to="/portfolio"
              className="btn-secondary-dark w-full sm:self-auto sm:w-auto"
            >
              View Our Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 space-y-8 sm:mt-14">
            {projects.map((project, i) => (
              <article
                key={project.slug}
                className="card-light group grid overflow-hidden lg:grid-cols-12"
              >
                <div className="relative flex h-48 items-center justify-center overflow-hidden border-b border-lightgrey bg-navy-900 sm:h-56 lg:col-span-4 lg:h-auto lg:border-b-0 lg:border-r">
                  <div
                    className="grid-overlay absolute inset-0 opacity-10"
                    style={{ backgroundSize: '24px 24px' }}
                    aria-hidden="true"
                  />
                  <span
                    className={`absolute left-4 top-4 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider ${
                      project.status === 'featured'
                        ? 'bg-copper-400 text-white'
                        : 'bg-white/10 text-white/80'
                    }`}
                  >
                    {project.statusLabel}
                  </span>
                  <div className="relative text-copper-400" aria-hidden="true">
                    <ProjectGlyph slug={project.slug} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8 lg:col-span-8 lg:p-10">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-bold text-copper-500">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate">
                      {project.category}
                    </p>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-navy-900">{project.title}</h3>
                  <p className="mt-3 max-w-2xl flex-1 text-sm leading-[1.65] text-slate">
                    {project.description}
                  </p>
                  <div className="mt-6">
                    <Link
                      to={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1.5 border-b border-copper-400 pb-0.5 text-sm font-semibold text-navy-900 transition-colors hover:text-copper-500"
                    >
                      View details
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-lightgrey/50">
        <div className="container-content py-16 sm:py-28">
          <SectionHeading eyebrow="How We Work" title="Our Development Process." />
          <ol className="mt-10 grid gap-10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => (
              <li key={step.number} className="relative border-t-2 border-navy-900/10 pt-7">
                <span
                  className="absolute -top-px left-0 h-0.5 w-12 bg-copper-400"
                  aria-hidden="true"
                />
                <span className="text-sm font-extrabold tracking-wider text-copper-500">
                  {step.number}
                </span>
                <h3 className="mt-3 text-lg font-bold text-navy-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-[1.65] text-slate">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}

function ProjectGlyph({ slug }: { slug: string }) {
  if (slug === 'asset-management-saas') {
    return (
      <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
        <rect x="10" y="14" width="52" height="44" rx="3" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="10" y1="26" x2="62" y2="26" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="18" cy="20" r="2" fill="currentColor" />
        <circle cx="26" cy="20" r="2" fill="currentColor" />
        <rect x="18" y="34" width="14" height="16" fill="currentColor" opacity="0.5" />
        <rect x="38" y="40" width="16" height="10" fill="currentColor" opacity="0.8" />
      </svg>
    );
  }
  if (slug === 'custom-business-applications') {
    return (
      <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
        <rect x="16" y="12" width="40" height="28" rx="3" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="30" y1="48" x2="42" y2="48" stroke="currentColor" strokeWidth="2.5" />
        <line x1="36" y1="40" x2="36" y2="48" stroke="currentColor" strokeWidth="2.5" />
        <line x1="24" y1="24" x2="48" y2="24" stroke="currentColor" strokeWidth="2" opacity="0.6" />
        <line x1="24" y1="31" x2="40" y2="31" stroke="currentColor" strokeWidth="2" opacity="0.6" />
        <rect x="12" y="54" width="48" height="6" rx="2" fill="currentColor" opacity="0.5" />
      </svg>
    );
  }
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
      <path
        d="M22 24 L10 36 L22 48 M50 24 L62 36 L50 48 M42 18 L30 54"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="58" cy="56" r="4" fill="#D97835" />
    </svg>
  );
}
