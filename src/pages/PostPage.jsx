import { ArrowRight, BookOpen, CheckCircle2, Home, Layers, Newspaper, Rocket } from 'lucide-react';
import { Button, Heading, ImageSlot } from '../components/atoms';
import { AuthorMeta, PageHeader } from '../components/molecules';
import { blogContent } from '../data/blogContent';

export function PostPage() {
  const { blogMeta, mainPost } = blogContent;

  return (
    <div>
      <PageHeader
        badge={null}
        icon={Newspaper}
        title={mainPost.title}
        subtitle={mainPost.subtitle}
      />

      <div style={{ marginBottom: '2rem' }}>
        <AuthorMeta
          studentName={blogMeta.studentName}
          institution={blogMeta.institution}
          publishDate={mainPost.publishDate}
        />
      </div>

      {/* SECCIÓN PRINCIPAL: Importancia en la actualidad */}
      <section className="section-block">
        <div className="section-header">
          <Heading level={2}>Importancia en la actualidad</Heading>
        </div>

        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div
            className="atom-surface atom-surface--padded"
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <ul
              style={{
                margin: 0,
                paddingLeft: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                color: 'var(--text-secondary)',
                fontSize: '1.02rem',
                lineHeight: 1.75,
              }}
            >
              {mainPost.importancePoints.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>

          <div style={{ maxWidth: '440px', width: '100%', margin: '0 auto' }}>
            <ImageSlot
              src={mainPost.image}
              alt={mainPost.imageAlt}
              caption={mainPost.imageCaption}
            />
          </div>
        </div>
      </section>

      {/* CONTINUAR LA LECTURA: Enlaces directos a las páginas temáticas */}
      <section className="section-block" style={{ marginTop: '3rem' }}>
        <div className="section-header">
          <Heading level={3}>Continúa explorando el blog</Heading>
          <p style={{ margin: '0.25rem 0 0', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Navega por las secciones académicas estructuradas sobre {blogMeta.technologyName}.
          </p>
        </div>

        <div className="grid-3">
          <div className="atom-surface atom-surface--padded" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)' }}>
              <BookOpen size={18} />
              <strong style={{ fontSize: '0.9rem' }}>Página 1</strong>
            </div>
            <Heading level={4} style={{ margin: 0 }}>¿Qué es la IA?</Heading>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, flex: 1 }}>
              Definición y las 3 características principales de la tecnología.
            </p>
            <Button to="/que-es" variant="secondary" icon={ArrowRight}>
              Ir a Página 1
            </Button>
          </div>

          <div className="atom-surface atom-surface--padded" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)' }}>
              <Layers size={18} />
              <strong style={{ fontSize: '0.9rem' }}>Página 2</strong>
            </div>
            <Heading level={4} style={{ margin: 0 }}>Ventajas y usos</Heading>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, flex: 1 }}>
              5 beneficios clave y sus aplicaciones en educación, empresas y la vida cotidiana.
            </p>
            <Button to="/ventajas" variant="secondary" icon={ArrowRight}>
              Ir a Página 2
            </Button>
          </div>

          <div className="atom-surface atom-surface--padded" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-primary)' }}>
              <Rocket size={18} />
              <strong style={{ fontSize: '0.9rem' }}>Página 3</strong>
            </div>
            <Heading level={4} style={{ margin: 0 }}>Retos y futuro</Heading>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, flex: 1 }}>
              Desafíos éticos, tendencias futuras y la postura y opinión crítica de la autora.
            </p>
            <Button to="/retos-futuro" variant="secondary" icon={ArrowRight}>
              Ir a Página 3
            </Button>
          </div>
        </div>
      </section>

      {/* Navegación inferior */}
      <div
        style={{
          marginTop: '2.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <Button to="/" variant="secondary" icon={Home}>
          Volver al Inicio
        </Button>
        <Button to="/que-es" variant="primary" icon={ArrowRight}>
          Siguiente: 1. ¿Qué es?
        </Button>
      </div>
    </div>
  );
}
