import { Link } from 'react-router-dom';
import { Target, Compass, Lightbulb, Layers, ArrowRight } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { PageHero } from '@/components/PageHero';
import { ClosingCta } from '@/components/ClosingCta';
import { services } from '@/data/site';

const approachSteps = [
  {
    title: 'Understand first',
    text: 'Every engagement starts with understanding the organisation, its people and the problem worth solving — before any code is written.',
  },
  {
    title: 'Design deliberately',
    text: 'We develop a technical architecture and solution approach that fits the requirement, rather than forcing requirements into a template.',
  },
  {
    title: 'Engineer and refine',
    text: 'Software is implemented, tested and refined with regular visibility, so the organisation shapes the outcome as it takes form.',
  },
  {
    title: 'Deliver and support',
    text: 'Deployment is not the end. We support solutions through their continued development and evolving operational needs.',
  },
];

const sectionIcons = [Target, Lightbulb, Compass, Layers];

const capabilitySections = [
  {
    heading: 'Our Mission',
    body: 'To provide quality technology and software engineering services that help organisations prosper and grow, while building a sustainable and supportive environment for our employees and their families.',
  },
  {
    heading: 'Our Philosophy',
    body: 'Technology should solve real problems. We believe software should be designed around the people and organisations using it, delivering meaningful value to stakeholders while supporting sustainable business growth.',
  },
  {
    heading: 'Our Approach',
    body: 'We work with businesses to understand their operational challenges and engineer solutions that improve efficiency, simplify processes, manage information and support long-term growth. Our capabilities cover the complete software development lifecycle, from requirements analysis and system architecture to implementation, deployment and ongoing technical support.',
  },
  {
    heading: 'Our Capabilities',
    body: 'We specialise in both general-purpose software solutions and custom-engineered applications designed around specific business requirements — spanning web platforms, automation, SaaS products, architecture consulting and specialised interactive software.',
  },
];

export default function AboutPage() {
  return (
    <Layout
      title="About Us | En Choate Technologies"
      description="En Choate Technologies is a software engineering company focused on creating technology solutions that provide meaningful value to organisations."
      path="/about"
    >
      <PageHero
        eyebrow="About Us"
        title="Engineering Solutions With Purpose."
        intro="En Choate Technologies is a software engineering company focused on creating technology solutions that provide meaningful value to organisations."
      />

      <section className="bg-warmwhite">
        <div className="container-content grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
          <div className="space-y-5 text-base leading-relaxed text-slate lg:col-span-7">
            <p>
              We believe good software begins with understanding the problem. Our approach combines
              technical engineering, structured project thinking and an appreciation for the people
              who use the systems we develop.
            </p>
            <p>
              We aim to build solutions that help businesses operate more effectively while
              creating lasting value for our clients and stakeholders.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="border-l-2 border-copper-400 bg-lightgrey/60 p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate">
                Where we're based
              </p>
              <p className="mt-3 text-xl font-bold text-navy-900">Trinidad and Tobago</p>
              <p className="mt-3 text-sm leading-[1.7] text-slate">
                Serving organisations locally, across the Caribbean and in international markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lightgrey/50">
        <div className="container-content py-16 sm:py-20">
          <div className="grid gap-px border border-lightgrey bg-lightgrey md:grid-cols-2">
            {capabilitySections.map((section, i) => {
              const Icon = sectionIcons[i];
              return (
                <article key={section.heading} className="bg-warmwhite p-8 sm:p-10">
                  <Icon className="h-7 w-7 text-copper-500" aria-hidden="true" />
                  <h2 className="mt-6 text-xl font-bold text-navy-900">{section.heading}</h2>
                  <p className="mt-4 text-sm leading-[1.7] text-slate">{section.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-dark">
        <div className="container-content py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">How We Engage</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Our Approach in Practice.</h2>
          </div>
          <ol className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {approachSteps.map((step, i) => (
              <li key={step.title} className="bg-navy-900 p-8">
                <span className="text-sm font-extrabold tracking-wider text-copper-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-bold text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-[1.65] text-white/60">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-warmwhite">
        <div className="container-content py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">What We Build</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Capabilities We Bring to Every Engagement.
            </h2>
          </div>
          <ul className="mt-12 grid gap-px border border-lightgrey bg-lightgrey sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to={`/services#${service.slug}`}
                  className="group flex items-center justify-between bg-warmwhite px-6 py-5 transition-colors hover:bg-white"
                >
                  <span className="text-sm font-semibold text-navy-900">{service.title}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-copper-500 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}
