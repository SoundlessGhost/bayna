import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/brand/Logo";
import { siteConfig } from "@/config/site";
import { footerNav, type NavItem } from "@/config/nav";
import { digitsOnly } from "@/lib/utils";

function FooterCol({ title, items }: { title: string; items: NavItem[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5 text-sm">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="text-muted transition-colors hover:text-brand">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const { contact, social } = siteConfig;

  return (
    <footer className="border-t border-border bg-background">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center" aria-label="Bayna home">
            <Logo className="text-2xl" />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted">{siteConfig.description}</p>
          {(social.facebook || social.instagram) && (
            <div className="mt-5 flex gap-3">
              {social.facebook && (
                <a href={social.facebook} aria-label="Facebook" className="text-muted hover:text-brand" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H9v3h2v6h3v-6h2.5l.5-3H14V9z" /></svg>
                </a>
              )}
              {social.instagram && (
                <a href={social.instagram} aria-label="Instagram" className="text-muted hover:text-brand" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
                </a>
              )}
            </div>
          )}
        </div>

        <FooterCol title="Shop" items={footerNav.shop} />
        <FooterCol title="Company" items={footerNav.company} />

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground">
            Contact
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>{contact.address}</li>
            <li>
              <a href={`tel:${digitsOnly(contact.phone)}`} className="transition-colors hover:text-brand">
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="transition-colors hover:text-brand">
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-border">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-sm text-muted sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-5">
            {footerNav.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}
