'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowRight, Linkedin, Twitter, Github } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  companyName: "Flèche vers l'Avenir",
  tagline: "Propulsez votre entreprise vers l'avenir avec des solutions technologiques innovantes",
  copyright: "© 2024 Flèche vers l'Avenir. Tous droits réservés.",

  // Company Section
  companyTitle: 'Entreprise',
  companyLinks: [
    { label: 'À propos', href: '/about' },
    { label: 'Carrières', href: '/careers' },
    { label: 'Innovation Lab', href: '/innovation' },
  ],

  // Services Section
  servicesTitle: 'Solutions',
  servicesLinks: [
    { label: 'Transformation Digitale', href: '/services/digital-transformation' },
    { label: 'Intelligence Artificielle', href: '/services/ai' },
    { label: 'Cloud Computing', href: '/services/cloud' },
  ],

  // Legal Section
  legalTitle: 'Légal',
  legalLinks: [
    { label: 'Confidentialité', href: '/privacy' },
    { label: "Conditions d'utilisation", href: '/terms' },
  ],

  // Contact Section
  contactTitle: 'Contact',
  contactEmail: 'contact@fleche-avenir.com',
  contactPhone: '+33 1 23 45 67 89',

  // Social Section
  socialTitle: 'Suivez-nous',
  socialLinks: [
    { platform: 'LinkedIn', href: 'https://linkedin.com/company/fleche-avenir', icon: 'linkedin' },
    { platform: 'Twitter', href: 'https://twitter.com/fleche_avenir', icon: 'twitter' },
  ],

  // Newsletter
  newsletterTitle: 'Newsletter Innovation',
  newsletterDescription: 'Recevez les dernières tendances technologiques',
  newsletterPlaceholder: 'Votre email',
  newsletterButtonText: "S'abonner",
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter subscription logic would go here
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'github':
        return <Github className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <section id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid gap-12 lg:grid-cols-6">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                <span data-editable="companyName">{config.companyName}</span>
              </h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                <span data-editable="tagline">{config.tagline}</span>
              </p>

              {/* Newsletter */}
              <div className="mt-8">
                <h4 className="font-semibold mb-3">
                  <span data-editable="newsletterTitle">{config.newsletterTitle}</span>
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  <span data-editable="newsletterDescription">{config.newsletterDescription}</span>
                </p>
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex gap-2"
                  data-form-id="695848d01c329327ebb21477"
                >
                  <input
                    type="email"
                    placeholder={config.newsletterPlaceholder}
                    className="flex-1 px-3 py-2 bg-background border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    data-editable="newsletterPlaceholder"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <span data-editable="newsletterButtonText">{config.newsletterButtonText}</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold mb-6">
                <span data-editable="companyTitle">{config.companyTitle}</span>
              </h4>
              <ul className="space-y-4">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Links */}
            <div>
              <h4 className="font-semibold mb-6">
                <span data-editable="servicesTitle">{config.servicesTitle}</span>
              </h4>
              <ul className="space-y-4">
                {config.servicesLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                      data-editable-href={`servicesLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`servicesLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-semibold mb-6">
                <span data-editable="legalTitle">{config.legalTitle}</span>
              </h4>
              <ul className="space-y-4">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleLinkClick(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social */}
            <div>
              <h4 className="font-semibold mb-6">
                <span data-editable="contactTitle">{config.contactTitle}</span>
              </h4>
              <div className="space-y-4 mb-8">
                <div>
                  <a
                    href={`mailto:${config.contactEmail}`}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    <span data-editable="contactEmail">{config.contactEmail}</span>
                  </a>
                </div>
                <div>
                  <a
                    href={`tel:${config.contactPhone}`}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    <span data-editable="contactPhone">{config.contactPhone}</span>
                  </a>
                </div>
              </div>

              <h4 className="font-semibold mb-4">
                <span data-editable="socialTitle">{config.socialTitle}</span>
              </h4>
              <div className="flex gap-3">
                {config.socialLinks.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-muted hover:bg-accent rounded-lg transition-colors duration-200"
                    data-editable-href={`socialLinks[${idx}].href`}
                    data-href={social.href}
                    aria-label={social.platform}
                  >
                    {renderIcon(social.icon)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-border" />

        {/* Copyright */}
        <div className="py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyright">{config.copyright}</span>
            </p>
            <div className="text-sm text-muted-foreground">
              Conçu pour l'innovation • Optimisé pour l'avenir
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
