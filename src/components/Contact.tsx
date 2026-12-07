import { site } from '@/config/site';
import type { Dictionary } from '@/content/types';
import { ArrowIcon, InstagramIcon, MailIcon, TelegramIcon } from './Icons';

export function Contact({ t }: { t: Dictionary }) {
  const links = [
    {
      href: site.contacts.instagram,
      label: t.contact.instagram,
      value: site.contacts.instagramHandle,
      Icon: InstagramIcon,
    },
    {
      href: site.contacts.telegram,
      label: t.contact.telegram,
      value: site.contacts.telegram.replace('https://t.me/', '@'),
      Icon: TelegramIcon,
    },
    {
      href: `mailto:${site.contacts.email}?subject=${encodeURIComponent(t.contact.emailSubject)}`,
      label: t.contact.email,
      value: site.contacts.email,
      Icon: MailIcon,
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        {/* The title scales with its column, so a long word never overflows. */}
        <div className="@container">
          <h2 className="heading text-[clamp(1.75rem,10cqi,4.5rem)]">
            {t.contact.title}
          </h2>
          <p className="text-muted mt-6 max-w-md text-lg leading-relaxed">
            {t.contact.text}
          </p>
        </div>
        <ul className="border-ink border-t md:self-end">
          {links.map(({ href, label, value, Icon }) => (
            <li key={label} className="border-ink border-b">
              <a
                href={href}
                {...(href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="group flex min-h-20 items-center gap-5 py-5"
              >
                <Icon className="size-5 shrink-0" />
                <span className="flex-1">
                  <span className="eyebrow text-muted block">{label}</span>
                  <span className="mt-1 block text-lg font-semibold break-all">
                    {value}
                  </span>
                </span>
                <ArrowIcon className="w-10 shrink-0 transition-transform group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
