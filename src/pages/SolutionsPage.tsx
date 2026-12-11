import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { PageHero } from '@/components/PageHero';
import { ClosingCta } from '@/components/ClosingCta';
import { solutions } from '@/data/site';

export default function SolutionsPage() {
  return (
    <Layout
      title="Industry Solutions | En Choate Technologies"
      description="How En Choate Technologies can develop software for retail, healthcare, education, construction, logistics, professional services and technology companies."
      path="/solutions"
    >
      <PageHero
        eyebrow="Industry Solutions"
        title="Software Solutions, Mapped to Your Sector."
        intro="Every industry has its own operational friction. These are the areas where we can develop practical software solutions for organisations like yours."
      />

      <section className="bg-warmwhite">
        <div className="container-content py-16 sm:py-24">
          <div className="grid gap-px border border-lightgrey bg-lightgrey md:grid-cols-2">
            {solutions.map((solution) => (
              <article key={solution.sector} className="flex flex-col bg-warmwhite p-8 sm:p-10">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-navy-900">
                    <solution.icon className="h-6 w-6 text-copper-400" aria-hidden="true" />
                  </span>
                  <h2 className="text-lg font-bold leading-snug text-navy-900">
                    {solution.sector}
                  </h2>
                </div>
                <p className="mt-6 text-sm leading-[1.7] text-slate">
                  <span className="font-semibold text-navy-900">The challenge: </span>
                  {solution.challenges}
                </p>
                <div className="mt-6 flex-1 border-t border-lightgrey pt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate">
                    Where we can help
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {solution.opportunities.map((opportunity) => (
                      <li
                        key={opportunity}
                        className="flex items-start gap-2.5 text-sm text-navy-900"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-copper-400"
                          aria-hidden="true"
                        />
                        {opportunity}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex items-start gap-4 border border-lightgrey bg-lightgrey/50 p-6">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-copper-500" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-slate">
              These sectors represent areas where En Choate Technologies can develop solutions,
              expressed as potential engagements — not as a claim that we have already implemented
              systems for every industry listed. We are happy to discuss your specific context and
              share relevant experience during an introductory call.
            </p>
          </div>

          <div className="mt-10 text-center">
            <Link to="/contact" className="btn-primary">
              Discuss Your Sector
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}
