import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, MessageCircle, Linkedin, Facebook, Github } from 'lucide-react';
import { Logo } from './Logo';
import { services, siteContact, socials } from '@/data/site';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/solutions', label: 'Solutions' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

const socialIcons = [Linkedin, Facebook, Github];

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="h-px w-full bg-white/10" aria-hidden="true">
        <div className="container-content relative">
          <div className="absolute left-5 top-0 h-px w-16 bg-copper-400 sm:left-8" />
        </div>
      </div>
      <div className="container-content grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5 lg:pr-12">
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-[1.7] text-white/55">
            A software engineering company based in Trinidad and Tobago, building custom software,
            web platforms and automation for organisations across the Caribbean and beyond.
          </p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-copper-400">
            Engineering Software. Empowering Businesses.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="lg:col-span-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
            Company
          </h3>
          <ul className="mt-6 space-y-3">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-white/60 transition-colors hover:text-copper-400"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services" className="lg:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
            Services
          </h3>
          <ul className="mt-6 space-y-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to={`/services#${service.slug}`}
                  className="text-sm text-white/60 transition-colors hover:text-copper-400"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/90">
            Contact
          </h3>
          <ul className="mt-6 space-y-4 text-sm text-white/60">
            <li>
              <a
                href={siteContact.phoneHref}
                className="flex items-start gap-3 transition-colors hover:text-copper-400"
              >
                <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {siteContact.phone}
              </a>
            </li>
            <li>
              <a
                href={siteContact.emailHref}
                className="flex items-start gap-3 break-all transition-colors hover:text-copper-400"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {siteContact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {siteContact.location}
            </li>
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-3">
            <a
              href={siteContact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message En Choate Technologies on WhatsApp"
              className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-copper-400 hover:text-copper-400"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp
            </a>
            <span className="h-px w-4 bg-white/15" aria-hidden="true" />
            {socials.map((social, i) => {
              const Icon = socialIcons[i];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={`${social.label} (placeholder link)`}
                  title={`${social.label} — placeholder until the company profile is published`}
                  className="p-1.5 text-white/50 transition-colors hover:text-copper-400"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-content flex flex-col items-start justify-between gap-2 py-6 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© 2026 En Choate Technologies. All Rights Reserved.</p>
          <p>Trinidad and Tobago · Caribbean · International</p>
        </div>
      </div>
    </footer>
  );
}
