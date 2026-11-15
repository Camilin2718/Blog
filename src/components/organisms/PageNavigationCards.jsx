import { ArrowRight, Cpu, Layers, Newspaper, Rocket } from 'lucide-react';
import { Badge, Button, Heading, SurfaceCard } from '../atoms';

const CARDS = [
  {
    to: '/entrada',
    badge: 'Entrada Publicada',
    icon: Newspaper,
    title: 'La importancia de la IA en la actualidad',
    description:
      'Relevancia contemporánea de la tecnología y aspectos clave en la actualidad.',
    cta: 'Leer entrada de blog',
  },
  {
    to: '/que-es',
    badge: 'Página 1',
    icon: Cpu,
    title: '1. ¿Qué es la inteligencia artificial?',
    description:
      'Definición fundamental y características principales de la tecnología.',
    cta: 'Explorar Página 1',
  },
  {
    to: '/ventajas',
    badge: 'Página 2',
    icon: Layers,
    title: '2. Ventajas y aplicaciones',
    description:
      'Beneficios clave y casos prácticos en educación, empresas y la vida cotidiana.',
    cta: 'Explorar Página 2',
  },
  {
    to: '/retos-futuro',
    badge: 'Página 3',
    icon: Rocket,
    title: '3. Retos y tendencias futuras',
    description:
      'Desafíos críticos, riesgos asociados, tendencias y opinión personal de la autora.',
    cta: 'Explorar Página 3',
  },
];

export function PageNavigationCards({ technologyName }) {
  return (
    <section className="section-block">
      <div className="section-header">
        <div>
          <Heading level={2}>Estructura completa del blog</Heading>
          <p style={{ margin: '0.35rem 0 0', color: 'var(--text-secondary)' }}>
            Explora la entrada oficial y las 3 páginas temáticas sobre <strong>{technologyName}</strong>.
          </p>
        </div>
      </div>

      <div className="grid-2">
        {CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <SurfaceCard key={card.to} interactive>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', height: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Badge variant="accent" icon={Icon}>
                    {card.badge}
                  </Badge>
                </div>
                <Heading level={3}>{card.title}</Heading>
                <p style={{ margin: 0, color: 'var(--text-secondary)', flex: 1, lineHeight: 1.6 }}>
                  {card.description}
                </p>
                <div style={{ marginTop: '0.5rem' }}>
                  <Button to={card.to} variant="secondary" icon={ArrowRight}>
                    {card.cta}
                  </Button>
                </div>
              </div>
            </SurfaceCard>
          );
        })}
      </div>
    </section>
  );
}
