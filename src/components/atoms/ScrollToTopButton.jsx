import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUp } from 'lucide-react';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const scrollY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
      setVisible(scrollY > 200);
    };

    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <button
      type="button"
      onClick={scrollToTop}
      className={`scroll-to-top ${visible ? 'scroll-to-top--visible' : ''}`}
      aria-label="Subir al comienzo de la página"
      title="Subir al comienzo"
    >
      <ArrowUp size={16} aria-hidden="true" />
      <span className="scroll-to-top__text">Subir</span>
    </button>,
    document.body
  );
}
