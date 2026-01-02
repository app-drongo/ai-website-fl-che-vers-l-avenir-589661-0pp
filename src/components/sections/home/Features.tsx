'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Shield, Rocket, Brain, Globe, Cpu } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: "Flèche vers l'Avenir",
  subtitle: 'Technologies révolutionnaires qui redéfinissent demain',
  description: "Découvrez les innovations qui propulsent l'humanité vers un futur extraordinaire",
  ctaText: "Explorer l'Avenir",
  ctaHref: '/explore',
  features: [
    {
      id: 'ai-quantum',
      icon: 'Brain',
      title: 'IA Quantique',
      description:
        "Intelligence artificielle alimentée par l'informatique quantique pour des capacités de traitement révolutionnaires",
      status: 'Actif',
      progress: 95,
    },
    {
      id: 'neural-interface',
      icon: 'Cpu',
      title: 'Interface Neurale',
      description:
        'Connexion directe cerveau-machine pour une interaction technologique sans précédent',
      status: 'Beta',
      progress: 78,
    },
    {
      id: 'holographic-computing',
      icon: 'Globe',
      title: 'Holographie 3D',
      description:
        'Environnements de travail holographiques pour une collaboration spatiale immersive',
      status: 'Développement',
      progress: 62,
    },
  ],
  capabilities: [
    'Traitement quantique instantané',
    'Sécurité cryptographique avancée',
    'Évolutivité infinie',
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Brain: Brain,
      Cpu: Cpu,
      Globe: Globe,
      Zap: Zap,
      Shield: Shield,
      Rocket: Rocket,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Zap;
    return IconComponent;
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'actif':
        return 'bg-primary text-primary-foreground';
      case 'beta':
        return 'bg-accent text-accent-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20 relative overflow-hidden">
      {/* Futuristic background pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => {
            const IconComponent = getIcon(feature.icon);
            return (
              <Card
                key={feature.id}
                className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-all duration-300 group"
              >
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <Badge className={getStatusColor(feature.status)}>
                      <span data-editable={`features[${idx}].status`}>{feature.status}</span>
                    </Badge>
                  </div>

                  <h3 className="text-2xl font-bold mb-4 text-card-foreground">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>

                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Progression</span>
                      <span className="text-primary font-medium">{feature.progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
                        style={{ width: `${feature.progress}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Capabilities */}
        <div className="bg-card/30 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-border/50">
          <h3 className="text-2xl font-bold mb-6 text-center text-card-foreground">
            Capacités Révolutionnaires
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {config.capabilities.map((capability, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-3 p-4 bg-background/50 rounded-lg"
              >
                <Zap className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">
                  <span data-editable={`capabilities[${idx}]`}>{capability}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}
