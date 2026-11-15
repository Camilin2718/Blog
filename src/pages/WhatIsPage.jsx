import { ArrowRight, Compass, Cpu } from 'lucide-react';
import { Button, Heading, ImageSlot } from '../components/atoms';
import { AuthorMeta, FeatureCard, PageHeader } from '../components/molecules';
import { blogContent } from '../data/blogContent';

export function WhatIsPage() {
  const { blogMeta, page1WhatIs } = blogContent;

  return (
    <div>
      {/* Encabezado de la página */}
      <PageHeader
        badge={page1WhatIs.badge}
        icon={Cpu}
        title={page1WhatIs.title}
        subtitle={page1WhatIs.subtitle}
      />

      <div style={{ marginBottom: '2rem' }}>
        <AuthorMeta
          studentName={blogMeta.studentName}
          institution={blogMeta.institution}
          publishDate={blogMeta.publishDate}
        />
      </div>

      {/* Definición con el título "Inteligencia artificial" y badge "Definición" */}
      <section id="definicion" className="definition-card">
        <div className="definition-card__grid">
          <div className="definition-card__body">
            <div className="definition-card__badge-row">
              <span className="atom-badge atom-badge--accent">
                <Compass size={14} aria-hidden="true" />
                <span>Definición</span>
              </span>
            </div>
            <Heading level={2} className="definition-card__title">
              Inteligencia artificial
            </Heading>
            <div
              className="definition-card__text"
              style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}
            >
              {page1WhatIs.definition.split('\n\n').map((p, idx) => (
                <p key={idx} style={{ margin: 0 }}>
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="definition-card__media">
            <ImageSlot
              src={page1WhatIs.image1}
              alt="Robots en proceso de ensamblaje"
              caption={page1WhatIs.image1Caption}
            />
          </div>
        </div>
      </section>

      {/* Características principales */}
      <section className="section-block">
        <div className="section-header">
          <Heading level={2}>Características principales</Heading>
        </div>
        <div className="grid-3">
          {page1WhatIs.characteristics.map((item, idx) => (
            <FeatureCard
              key={item.id}
              marker={`0${idx + 1}`}
              badge="Característica"
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>

      {/* Enlace destacado a la entrada del blog */}
      <section className="section-block">
        <div
          className="atom-surface atom-surface--padded"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.25rem',
            borderLeft: '4px solid var(--accent-primary)',
          }}
        >
          <div>
            <span className="atom-badge atom-badge--accent" style={{ marginBottom: '0.5rem', display: 'inline-flex' }}>
              Entrada publicada del blog
            </span>
            <Heading level={3} style={{ margin: '0.2rem 0 0.35rem' }}>
              La importancia de la inteligencia artificial en la actualidad
            </Heading>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Consulta el artículo completo con los puntos clave sobre la relevancia y el impacto actual de esta tecnología.
            </p>
          </div>
          <Button to="/entrada" variant="primary" icon={ArrowRight}>
            Leer entrada publicada
          </Button>
        </div>
      </section>

      {/* Navegación al siguiente tema */}
      <div
        style={{
          marginTop: '2.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <Button to="/" variant="secondary">
          Volver al Inicio
        </Button>
        <Button to="/ventajas" variant="primary" icon={ArrowRight}>
          Siguiente: 2. Ventajas y aplicaciones
        </Button>
      </div>
    </div>
  );
}
