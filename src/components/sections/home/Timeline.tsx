'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Cpu, Rocket } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_TIMELINE = {
  title: "Votre Trajectoire vers l'Innovation",
  subtitle: 'Découvrez comment nous propulsons votre transformation digitale étape par étape',
  ctaText: 'Commencer votre transformation',
  ctaHref: '/contact',
  milestones: [
    {
      id: '1',
      year: 'Phase 1',
      title: 'Analyse & Stratégie',
      description:
        "Évaluation complète de votre infrastructure technologique actuelle et définition de votre vision d'avenir",
      status: 'completed',
      icon: 'cpu',
      technologies: ['IA', 'Cloud', 'Analytics'],
    },
    {
      id: '2',
      year: 'Phase 2',
      title: 'Transformation Digitale',
      description:
        'Implémentation de solutions innovantes pour optimiser vos processus et accélérer votre croissance',
      status: 'current',
      icon: 'zap',
      technologies: ['Automation', 'IoT', 'Blockchain'],
    },
    {
      id: '3',
      year: 'Phase 3',
      title: 'Excellence Opérationnelle',
      description:
        'Optimisation continue et évolution vers des technologies de pointe pour maintenir votre avantage concurrentiel',
      status: 'upcoming',
      icon: 'rocket',
      technologies: ['Quantum', 'Edge Computing', '5G'],
    },
  ],
} as const;

type TimelineProps = Partial<typeof DEFAULT_TIMELINE>;

export default function Timeline(props: TimelineProps) {
  const config = { ...DEFAULT_TIMELINE, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'cpu':
        return <Cpu className="w-6 h-6" />;
      case 'zap':
        return <Zap className="w-6 h-6" />;
      case 'rocket':
        return <Rocket className="w-6 h-6" />;
      default:
        return <Zap className="w-6 h-6" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-primary text-primary-foreground';
      case 'current':
        return 'bg-accent text-accent-foreground border-2 border-primary';
      case 'upcoming':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="timeline" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-muted hidden md:block"></div>

          {/* Timeline Items */}
          <div className="space-y-12 lg:space-y-16">
            {config.milestones.map((milestone, idx) => (
              <div
                key={milestone.id}
                className="relative flex flex-col md:flex-row items-start gap-6 md:gap-8"
              >
                {/* Timeline Node */}
                <div
                  className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center ${getStatusColor(milestone.status)} shadow-lg transition-all duration-300 hover:scale-110 relative z-10`}
                >
                  {getIcon(milestone.icon)}
                </div>

                {/* Content Card */}
                <Card className="flex-1 bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card/80 transition-all duration-300 hover:shadow-xl">
                  <CardContent className="p-6 lg:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                      <div className="flex items-center gap-3 mb-2 sm:mb-0">
                        <Badge variant="outline" className="text-xs font-medium">
                          <span data-editable={`milestones[${idx}].year`}>{milestone.year}</span>
                        </Badge>
                        <Badge
                          variant={milestone.status === 'current' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {milestone.status === 'completed' && 'Terminé'}
                          {milestone.status === 'current' && 'En cours'}
                          {milestone.status === 'upcoming' && 'À venir'}
                        </Badge>
                      </div>
                    </div>

                    <h3 className="text-xl lg:text-2xl font-bold mb-3 text-foreground">
                      <span data-editable={`milestones[${idx}].title`}>{milestone.title}</span>
                    </h3>

                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      <span data-editable={`milestones[${idx}].description`}>
                        {milestone.description}
                      </span>
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {milestone.technologies.map((tech, techIdx) => (
                        <Badge
                          key={techIdx}
                          variant="secondary"
                          className="text-xs bg-primary/10 text-primary hover:bg-primary/20"
                        >
                          <span data-editable={`milestones[${idx}].technologies[${techIdx}]`}>
                            {tech}
                          </span>
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16 lg:mt-24">
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
        </div>
      </div>
    </section>
  );
}
