import { ArrowRight, Newspaper } from 'lucide-react';
import { Button, Heading } from '../components/atoms';
import { AuthorMeta, HeroBanner } from '../components/molecules';
import { PageNavigationCards } from '../components/organisms';
import { blogContent } from '../data/blogContent';

export function HomePage() {
  const { blogMeta, mainPost } = blogContent;

  return (
    <div>
      <HeroBanner
        blogTitle={blogMeta.blogTitle}
        blogSubtitle={blogMeta.blogSubtitle}
        description={blogMeta.description}
        technologyName={blogMeta.technologyName}
        bannerImage={blogMeta.bannerImage}
        bannerAlt={blogMeta.bannerAlt}
      />

      <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
        <AuthorMeta
          studentName={blogMeta.studentName}
          institution={blogMeta.institution}
          publishDate={blogMeta.publishDate}
        />
      </div>

      {/* Entrada Publicada destacada directamente en el Inicio (Requisito de la entrega) */}
      <section className="section-block" style={{ marginBottom: '2.5rem' }}>
        <div
          className="atom-surface atom-surface--padded"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            borderLeft: '4px solid var(--accent-primary)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}
          >
            <span className="atom-badge atom-badge--accent">
              <Newspaper size={14} aria-hidden="true" />
              <span>Entrada publicada del blog</span>
            </span>
            <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
              {mainPost.publishDate}
            </span>
          </div>

          <div>
            <Heading level={2} style={{ fontSize: '1.35rem', margin: '0 0 0.45rem' }}>
              {mainPost.title}
            </Heading>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.6 }}>
              {mainPost.subtitle}
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '0.25rem' }}>
            <Button to="/entrada" variant="primary" icon={ArrowRight}>
              Leer entrada completa
            </Button>
          </div>
        </div>
      </section>

      {/* Mapa de navegación académica hacia todas las secciones */}
      <PageNavigationCards technologyName={blogMeta.technologyName} />
    </div>
  );
}
