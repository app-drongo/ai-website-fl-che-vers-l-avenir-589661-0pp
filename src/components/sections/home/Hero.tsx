'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Rocket, Shield } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: "Propulsez votre entreprise vers l'avenir",
  subtitle: 'Solutions technologiques innovantes pour une transformation digitale réussie',
  description:
    "Découvrez comment nos technologies de pointe peuvent révolutionner votre business et vous donner l'avantage concurrentiel de demain.",
  ctaText: 'Commencer la transformation',
  ctaHref: '/contact',
  secondaryCtaText: 'Découvrir nos solutions',
  secondaryCtaHref: '/solutions',
  imageUrl:
    'https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=1200&auto=format&fit=crop',
  imageAlt: 'Technologie futuriste et innovation',
  features: ['Innovation continue', 'Performance optimale', 'Sécurité avancée'],
  badge: 'Nouvelle génération',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);
  const [glowEffect, setGlowEffect] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const glowInterval = setInterval(() => {
      setGlowEffect(prev => !prev);
    }, 3000);

    return () => clearInterval(glowInterval);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="relative bg-background text-foreground overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      {/* Floating particles effect */}
      <div className="absolute inset-0 opacity-30">
        <div
          className={`absolute top-20 left-10 w-2 h-2 bg-primary rounded-full transition-all duration-1000 ${isVisible ? 'animate-pulse' : ''}`}
        />
        <div
          className={`absolute top-40 right-20 w-1 h-1 bg-accent rounded-full transition-all duration-1500 ${isVisible ? 'animate-bounce' : ''}`}
        />
        <div
          className={`absolute bottom-32 left-1/4 w-3 h-3 bg-secondary rounded-full transition-all duration-2000 ${isVisible ? 'animate-pulse' : ''}`}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
        <div className="grid gap-12 lg:gap-20 lg:grid-cols-2 items-center">
          {/* Content Column */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            {/* Badge */}
            <div className="flex justify-start">
              <Badge
                variant="secondary"
                className="bg-primary/10 text-primary border-primary/20 px-4 py-2"
              >
                <Zap className="w-4 h-4 mr-2" />
                <span data-editable="badge">{config.badge}</span>
              </Badge>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                <span
                  data-editable="title"
                  className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent"
                >
                  {config.title}
                </span>
              </h1>

              <p className="text-xl sm:text-2xl text-muted-foreground font-medium">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>

              <p className="text-lg text-muted-foreground max-w-2xl">
                <span data-editable="description">{config.description}</span>
              </p>
            </div>

            {/* Features */}
            <div className="flex flex-wrap gap-4">
              {config.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 bg-card text-card-foreground px-4 py-2 rounded-lg border border-border"
                >
                  {idx === 0 && <Rocket className="w-4 h-4 text-primary" />}
                  {idx === 1 && <Zap className="w-4 h-4 text-primary" />}
                  {idx === 2 && <Shield className="w-4 h-4 text-primary" />}
                  <span data-editable={`features[${idx}]`} className="text-sm font-medium">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handlePrimaryClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                size="lg"
                className={`bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group ${glowEffect ? 'shadow-lg shadow-primary/25' : ''}`}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                variant="outline"
                size="lg"
                className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Image Column */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden">
              <CardContent className="p-0">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={config.imageUrl}
                    alt={config.imageAlt}
                    data-editable-src="imageUrl"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    priority
                  />

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />

                  {/* Floating tech elements */}
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 border border-border/50">
                    <Zap className="w-6 h-6 text-primary animate-pulse" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/10 rounded-full blur-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
