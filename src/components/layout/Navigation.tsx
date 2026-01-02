'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Badge } from '@/components/ui/badge';
import { Menu, X, ArrowRight, Zap, Rocket, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  logo: 'TechFuture',
  logoIcon: 'rocket',
  primaryItems: [
    { label: 'Accueil', href: '#hero', icon: 'home' },
    { label: 'Vision', href: '#about', icon: 'globe' },
    { label: 'Innovation', href: '#features', icon: 'zap' },
    { label: 'Avenir', href: '#timeline', icon: 'rocket' },
  ],
  secondaryItems: [
    { label: 'About', href: '#about' },
    { label: 'Features', href: '#features' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ],
  ctaText: 'Démarrer',
  ctaHref: '#contact',
  badge: 'Nouvelle ère',
  tagline: "L'avenir commence maintenant",
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== 'undefined') {
        setIsScrolled(window.scrollY > 20);
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'rocket':
        return <Rocket className="w-4 h-4" />;
      case 'zap':
        return <Zap className="w-4 h-4" />;
      case 'globe':
        return <Globe className="w-4 h-4" />;
      default:
        return <ArrowRight className="w-4 h-4" />;
    }
  };

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  return (
    <section id="navigation">
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/80 backdrop-blur-lg border-b border-border shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                {getIcon(config.logoIcon)}
              </div>
              <div className="flex flex-col">
                <span
                  className="text-xl font-bold text-foreground cursor-pointer"
                  onClick={() => handleNavClick('#hero')}
                  data-editable="logo"
                >
                  {config.logo}
                </span>
                <span
                  className="text-xs text-muted-foreground hidden sm:block"
                  data-editable="tagline"
                >
                  {config.tagline}
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <NavigationMenu>
                <NavigationMenuList className="flex space-x-6">
                  {config.primaryItems.map((item, idx) => (
                    <NavigationMenuItem key={idx}>
                      <Button
                        variant="ghost"
                        className="flex items-center space-x-2 text-foreground hover:text-primary hover:bg-accent transition-all duration-200"
                        onClick={() => handleNavClick(item.href)}
                        data-editable-href={`primaryItems[${idx}].href`}
                        data-href={item.href}
                      >
                        {getIcon(item.icon)}
                        <span data-editable={`primaryItems[${idx}].label`}>{item.label}</span>
                      </Button>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </div>

            {/* CTA & Badge */}
            <div className="hidden lg:flex items-center space-x-4">
              <Badge variant="secondary" className="bg-accent text-accent-foreground">
                <span data-editable="badge">{config.badge}</span>
              </Badge>
              <Button
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 group"
                onClick={() => handleNavClick(config.ctaHref)}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background text-foreground w-80">
                <div className="flex flex-col space-y-6 mt-8">
                  {/* Mobile Logo */}
                  <div className="flex items-center space-x-3 pb-6 border-b border-border">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                      {getIcon(config.logoIcon)}
                    </div>
                    <div>
                      <span className="text-lg font-bold" data-editable="logo">
                        {config.logo}
                      </span>
                      <p className="text-sm text-muted-foreground" data-editable="tagline">
                        {config.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Primary Navigation */}
                  <div className="space-y-3">
                    {config.primaryItems.map((item, idx) => (
                      <Button
                        key={idx}
                        variant="ghost"
                        className="w-full justify-start text-left space-x-3 h-12"
                        onClick={() => handleNavClick(item.href)}
                        data-editable-href={`primaryItems[${idx}].href`}
                        data-href={item.href}
                      >
                        {getIcon(item.icon)}
                        <span data-editable={`primaryItems[${idx}].label`}>{item.label}</span>
                      </Button>
                    ))}
                  </div>

                  {/* Secondary Navigation */}
                  <div className="pt-6 border-t border-border space-y-2">
                    {config.secondaryItems.map((item, idx) => (
                      <Button
                        key={idx}
                        variant="ghost"
                        className="w-full justify-start text-muted-foreground hover:text-foreground"
                        onClick={() => handleNavClick(item.href)}
                        data-editable-href={`secondaryItems[${idx}].href`}
                        data-href={item.href}
                      >
                        <span data-editable={`secondaryItems[${idx}].label`}>{item.label}</span>
                      </Button>
                    ))}
                  </div>

                  {/* Mobile CTA */}
                  <div className="pt-6">
                    <Badge variant="secondary" className="mb-4 bg-accent text-accent-foreground">
                      <span data-editable="badge">{config.badge}</span>
                    </Badge>
                    <Button
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 group"
                      onClick={() => handleNavClick(config.ctaHref)}
                      data-editable-href="ctaHref"
                      data-href={config.ctaHref}
                    >
                      <span data-editable="ctaText">{config.ctaText}</span>
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </section>
  );
}
