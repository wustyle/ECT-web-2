import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ClosingCtaProps {
  heading?: string;
  text?: string;
  buttonLabel?: string;
}

export function ClosingCta({
  heading = "Have a Challenge Worth Solving?",
  text = "Let's discuss how the right technology can help your organisation move forward.",
  buttonLabel = 'Start a Conversation',
}: ClosingCtaProps) {
  return (
    <section className="section-dark relative overflow-hidden">
      <div
        className="grid-overlay pointer-events-none absolute inset-0 opacity-[0.05]"
        aria-hidden="true"
      />
      <div className="container-content relative flex flex-col items-center gap-7 py-20 text-center sm:py-28">
        <p className="eyebrow eyebrow-center">Start the Conversation</p>
        <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
          {heading}
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-white/70">{text}</p>
        <Link to="/contact" className="btn-primary mt-2">
          {buttonLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
