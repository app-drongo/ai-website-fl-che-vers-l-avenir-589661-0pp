'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Rocket, Brain } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_ABOUT = {
  title: "L'Innovation au Cœur de Votre Transformation",
  subtitle: "Nous façonnons l'avenir technologique de votre entreprise",
  description:
    "Depuis notre création, nous repoussons les limites de l'innovation pour propulser les entreprises vers l'excellence numérique. Notre expertise en technologies de pointe transforme vos défis en opportunités de croissance.",
  missionTitle: 'Notre Mission',
  missionText:
    "Accélérer votre évolution digitale grâce à des solutions technologiques révolutionnaires qui redéfinissent les standards de performance et d'efficacité.",
  values: [
    {
      icon: 'Zap',
      title: 'Innovation Continue',
      description:
        "Nous anticipons les tendances technologiques pour vous offrir des solutions d'avant-garde",
    },
    {
      icon: 'Rocket',
      title: 'Performance Optimale',
      description: 'Chaque solution est conçue pour maximiser votre efficacité opérationnelle',
    },
    {
      icon: 'Brain',
      title: 'Intelligence Stratégique',
      description: "Notre approche analytique transforme la complexité en simplicité d'usage",
    },
  ],
  stats: [
    { number: '500+', label: 'Projets Réalisés' },
    { number: '98%', label: 'Satisfaction Client' },
    { number: '15+', label: "Années d'Expertise" },
  ],
  ctaText: 'Découvrir Nos Solutions',
  ctaHref: '/solutions',
  imageUrl:
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop',
  imageAlt: 'Vision futuriste de la technologie',
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap':
        return <Zap className="h-8 w-8" />;
      case 'Rocket':
        return <Rocket className="h-8 w-8" />;
      case 'Brain':
        return <Brain className="h-8 w-8" />;
      default:
        return <Zap className="h-8 w-8" />;
    }
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="about" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl lg:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-foreground/80 max-w-4xl mx-auto leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-16 lg:gap-24 lg:grid-cols-2 items-center mb-20">
          {/* Mission Section */}
          <div className="space-y-8">
            <div>
              <Badge variant="secondary" className="mb-4 text-sm font-medium">
                <span data-editable="missionTitle">{config.missionTitle}</span>
              </Badge>
              <p className="text-lg text-foreground/90 leading-relaxed">
                <span data-editable="missionText">{config.missionText}</span>
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {config.stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl lg:text-3xl font-bold text-primary mb-1">
                    <span data-editable={`stats[${idx}].number`}>{stat.number}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 p-1">
              <Image
                src={config.imageUrl}
                alt={config.imageAlt}
                data-editable-src="imageUrl"
                width={600}
                height={600}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <div className="grid gap-8 md:grid-cols-3">
            {config.values.map((value, idx) => (
              <Card
                key={idx}
                className="bg-card/50 border-border/50 hover:bg-card/80 transition-colors duration-300"
              >
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                    {getIcon(value.icon)}
                  </div>
                  <h3 className="text-xl font-semibold mb-4">
                    <span data-editable={`values[${idx}].title`}>{value.title}</span>
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`values[${idx}].description`}>{value.description}</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-medium group"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}
