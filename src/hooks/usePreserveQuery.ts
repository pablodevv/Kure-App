import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function usePreserveQuery() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const currentParams = new URLSearchParams(window.location.search);
    if (!currentParams.toString()) return;

    const handleLinkClicks = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('#')) return;

      e.preventDefault();
      const hasQuery = href.includes('?');
      const separator = hasQuery ? '&' : '?';
      navigate(`${href}${separator}${currentParams.toString()}`);
    };

    document.addEventListener('click', handleLinkClicks);
    return () => document.removeEventListener('click', handleLinkClicks);
  }, [location, navigate]);
}
