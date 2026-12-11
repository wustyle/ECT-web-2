import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { PageHero } from '@/components/PageHero';
import { ClosingCta } from '@/components/ClosingCta';
import { services } from '@/data/site';

export default function ServicesPage() {
  return (
    <Layout
      title="Services | En Choate Technologies"
      description="Custom software engineering, web development, business automation, SaaS solutions, software architecture and consulting, and game development services."
      path="/services"
    >
      <PageHero
        eyebrow="Our Services"
        title="Software Services, End to End."
        intro="From first requirements workshop to deployment and support, we cover the complete software development lifecycle. Explore each capability below."
      />

      <section className="bg-warmwhite">
        <div className="container-content py-16 sm:py-24">
          <div className="space-y-0">
            {services.map((service, index) => (
              <article
                key={service.slug}
                id={service.slug}
                className="scroll-mt-28 border-t border-lightgrey py-14 first:border-t-0 first:pt-0 last:border-b last:border-lightgrey sm:py-16"
              >
                <div className="grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-5">
                      <span className="text-sm font-extrabold tracking-wider text-copper-500">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="h-px w-10 bg-copper-400" aria-hidden="true" />
                      <service.icon className="h-6 w-6 text-navy-900" aria-hidden="true" />
                    </div>
                    <h2 className="mt-6 text-2xl font-bold leading-tight tracking-tight text-navy-900 sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-5 text-base leading-[1.7] text-slate">
                      {service.description}
                    </p>
                    <Link
                      to="/contact"
                      className="mt-7 inline-flex items-center gap-2 border-b border-copper-400 pb-0.5 text-sm font-semibold text-navy-900 transition-colors hover:text-copper-500"
                    >
                      Discuss this service
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="lg:col-span-7">
                    <ul className="grid gap-px border border-lightgrey bg-lightgrey sm:grid-cols-2">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 bg-warmwhite px-5 py-4"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-copper-500"
                            aria-hidden="true"
                          />
                          <span className="text-sm font-medium text-navy-900">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        heading="Not Sure Which Service Fits?"
        text="Tell us about your operational challenge and we'll help you determine the right approach."
        buttonLabel="Talk to an Engineer"
      />
    </Layout>
  );
}
