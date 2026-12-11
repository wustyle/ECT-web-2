import { useParams, Navigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info, ImageOff } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { PageHero } from '@/components/PageHero';
import { ClosingCta } from '@/components/ClosingCta';
import { projects } from '@/data/site';

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <Layout
      title={`${project.title} | En Choate Technologies Portfolio`}
      description={project.description}
      path={`/portfolio/${project.slug}`}
    >
      <PageHero
        eyebrow={project.statusLabel}
        title={project.title}
        intro={project.description}
      />

      <section className="bg-warmwhite">
        <div className="container-content py-16 sm:py-20">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-copper-500 transition-colors hover:text-copper-600"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to portfolio
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate">
                {project.category}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl">
                About This Project
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate">
                {project.longDescription ?? project.description}
              </p>

              <div className="mt-8 flex items-start gap-4 border border-lightgrey bg-lightgrey/50 p-6">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-copper-500" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-slate">
                  We publish project detail only when it is verified and approved for release. No
                  client names, usage statistics or outcome claims are invented for this portfolio.
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border border-lightgrey bg-white p-6">
                <ImageOff className="h-5 w-5 shrink-0 text-slate" aria-hidden="true" />
                <p className="text-sm text-slate">
                  Screenshots and demonstration material for this entry are pending publication
                  approval and will appear here.
                </p>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="card-light p-8">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate">
                  Project Summary
                </h3>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-navy-900">Category</dt>
                    <dd className="mt-1 text-slate">{project.category}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-navy-900">Status</dt>
                    <dd className="mt-1 text-slate">{project.statusLabel}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-navy-900">Technologies</dt>
                    <dd className="mt-1 text-slate">
                      {project.technologies?.length
                        ? project.technologies.join(', ')
                        : 'Published where verified for each engagement.'}
                    </dd>
                  </div>
                </dl>
                <Link
                  to="/contact"
                  className="btn-primary mt-8 w-full"
                >
                  Discuss a Similar Project
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ClosingCta />
    </Layout>
  );
}
