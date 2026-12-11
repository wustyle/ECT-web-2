import { useState, type FormEvent } from 'react';
import { Mail, MapPin, MessageCircle, Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { PageHero } from '@/components/PageHero';
import { services, siteContact } from '@/data/site';
import { getSupabase } from '@/lib/supabase';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const inputClasses =
  'w-full border border-lightgrey bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-light transition-colors focus:border-copper-400 focus:outline-none focus:ring-2 focus:ring-copper-400/30';

const labelClasses = 'block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900 mb-2';

interface FormState {
  name: string;
  organization: string;
  email: string;
  phone: string;
  serviceInterest: string;
  message: string;
}

const initialForm: FormState = {
  name: '',
  organization: '',
  email: '',
  phone: '',
  serviceInterest: '',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<FormStatus>('idle');

  const update = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    try {
      const { error } = await getSupabase()
        .from('contact_submissions')
        .insert({
          name: form.name.trim(),
          organization: form.organization.trim() || null,
          email: form.email.trim(),
          phone: form.phone.trim() || null,
          service_interest: form.serviceInterest || null,
          message: form.message.trim(),
        });
      if (error) throw error;
      setStatus('success');
      setForm(initialForm);
    } catch {
      setStatus('error');
    }
  }

  return (
    <Layout
      title="Contact Us | En Choate Technologies"
      description="Discuss a project with En Choate Technologies. Call, email, WhatsApp or send us a message about the software you're looking to build."
      path="/contact"
    >
      <PageHero
        eyebrow="Contact"
        title="Tell Us What You're Looking to Build."
        intro="Whether you have a defined project or an operational challenge you'd like to explore, we'd like to hear about it."
      />

      <section className="bg-warmwhite">
        <div className="container-content grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <div className="card-light border-t-2 border-t-copper-400 p-8 sm:p-10">
              {status === 'success' ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <CheckCircle2 className="h-14 w-14 text-green-600" aria-hidden="true" />
                  <h2 className="mt-6 text-2xl font-bold text-navy-900">Message Received</h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate">
                    Thank you for reaching out. Your message has been delivered to our team and we
                    will get back to you shortly. If your enquiry is urgent, please call or message
                    us on WhatsApp using the details alongside.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-8 btn-secondary-dark"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate={false}>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelClasses}>
                        Name <span className="text-copper-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={update('name')}
                        placeholder="Your full name"
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label htmlFor="organization" className={labelClasses}>
                        Business or Organisation
                      </label>
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        value={form.organization}
                        onChange={update('organization')}
                        placeholder="Company name (optional)"
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className={labelClasses}>
                        Email Address <span className="text-copper-500" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={update('email')}
                        placeholder="you@company.com"
                        className={inputClasses}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className={labelClasses}>
                        Telephone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={update('phone')}
                        placeholder="Optional"
                        className={inputClasses}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="serviceInterest" className={labelClasses}>
                        Service of Interest
                      </label>
                      <select
                        id="serviceInterest"
                        name="serviceInterest"
                        value={form.serviceInterest}
                        onChange={update('serviceInterest')}
                        className={inputClasses}
                      >
                        <option value="">Select a service (optional)</option>
                        {services.map((service) => (
                          <option key={service.slug} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                        <option value="Other">Something else</option>
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className={labelClasses}>
                        Project Description{' '}
                        <span className="text-copper-500" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={update('message')}
                        placeholder="Tell us about your organisation, the challenge you're facing and what you're hoping to build."
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="mt-6 flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <p>
                        Something went wrong and your message was not delivered. Please try again,
                        or reach us directly by telephone, email or WhatsApp.
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {status === 'submitting' ? 'Sending…' : 'Send Message'}
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <p className="mt-4 text-xs leading-relaxed text-slate">
                    Your details are used only to respond to your enquiry.
                  </p>
                </form>
              )}
            </div>
          </div>

          {/* Contact details */}
          <aside className="lg:col-span-5">
            <div className="section-dark border-t-2 border-copper-400 p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper-400">
                Direct Lines
              </p>
              <h2 className="mt-3 text-xl font-bold">Contact Details</h2>
              <p className="mt-3 text-sm leading-[1.7] text-white/70">
                Prefer to reach out directly? Use whichever channel suits you best.
              </p>
              <ul className="mt-9 space-y-6 text-sm">
                <li>
                  <a
                    href={siteContact.phoneHref}
                    className="group flex items-start gap-4"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 transition-colors group-hover:border-copper-400">
                      <Phone className="h-5 w-5 text-copper-400" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/50">
                        Telephone
                      </span>
                      <span className="mt-1 block font-semibold text-white transition-colors group-hover:text-copper-300">
                        {siteContact.phone}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a href={siteContact.emailHref} className="group flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 transition-colors group-hover:border-copper-400">
                      <Mail className="h-5 w-5 text-copper-400" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/50">
                        Email
                      </span>
                      <span className="mt-1 block break-all font-semibold text-white transition-colors group-hover:text-copper-300">
                        {siteContact.email}
                      </span>
                    </span>
                  </a>
                </li>
                <li className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15">
                    <MapPin className="h-5 w-5 text-copper-400" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/50">
                      Location
                    </span>
                    <span className="mt-1 block font-semibold text-white">
                      {siteContact.location}
                    </span>
                  </span>
                </li>
              </ul>

              <a
                href={siteContact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 flex w-full items-center justify-center gap-2 bg-[#25D366] px-6 py-3.5 text-sm font-bold text-navy-950 transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Message Us on WhatsApp
              </a>
              <p className="mt-3 text-center text-xs text-white/50">
                Opens a WhatsApp chat with our team.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  );
}
