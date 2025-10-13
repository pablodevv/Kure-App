// src/hooks/useKeepQueryRobust.ts
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Hook robusto pra preservar a query inicial (ex: ?facebookutmify=...)
 * - Deve ser usado dentro do <Router>
 * - Monkey-patch history.pushState/replaceState para automaticamente anexar a query preservada
 * - Evita tocar links externos e anchors com #
 */
export function useKeepQueryRobust() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    // captura a query inicial (pode ser vazio)
    const initialQuery = window.location.search || '';
    if (!initialQuery) return; // se não veio nada na entrada, não precisa forçar nada

    // helper que anexa a query preservada quando a URL não contém query
    const appendPreservedQuery = (url: string) => {
      try {
        // url pode ser pathname, /path?x=1, ou full absolute
        const u = new URL(url, window.location.origin);
        if (!u.search) {
          u.search = initialQuery.startsWith('?') ? initialQuery : `?${initialQuery}`;
        }
        return u.pathname + u.search + u.hash;
      } catch (err) {
        // se URL inválida, fallback simples:
        if (url.includes('?')) return url;
        return `${url}${initialQuery}`;
      }
    };

    // --- Monkey-patch pushState/replaceState ---
    const originalPush = history.pushState;
    const originalReplace = history.replaceState;

    history.pushState = function (state: any, title: string, url?: string | null) {
      if (typeof url === 'string' && url !== '') {
        // se url é externa, não mexe (começa com http(s) e não é do mesmo origin)
        try {
          const u = new URL(url, window.location.origin);
          if (u.origin === window.location.origin) {
            url = appendPreservedQuery(url);
          }
        } catch {
          // se deu erro ao parsear, tenta append simples
          if (!url.includes('?')) url = `${url}${initialQuery}`;
        }
      }
      return originalPush.apply(this, [state, title, url]);
    };

    history.replaceState = function (state: any, title: string, url?: string | null) {
      if (typeof url === 'string' && url !== '') {
        try {
          const u = new URL(url, window.location.origin);
          if (u.origin === window.location.origin) {
            url = appendPreservedQuery(url);
          }
        } catch {
          if (!url.includes('?')) url = `${url}${initialQuery}`;
        }
      }
      return originalReplace.apply(this, [state, title, url]);
    };

    // Se a rota atual não tem query (mas a inicial tem), substitui a URL atual adicionando a query
    if (!window.location.search && initialQuery) {
      const newUrl = window.location.pathname + initialQuery + window.location.hash;
      history.replaceState(history.state, document.title, newUrl);
    }

    // Intercepta cliques em <a> internos e usa navigate com query anexada
    const onDocClick = (e: MouseEvent) => {
      // Ignora botões diferentes do esquerdo / com modifier
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = (e.target as HTMLElement).closest('a') as HTMLAnchorElement | null;
      if (!target) return;

      const href = target.getAttribute('href');
      // se não tem href, ou é anchor, ou começa com http/https e é externo, ignora
      if (!href || href.startsWith('#')) return;
      try {
        const url = new URL(href, window.location.origin);
        if (url.origin !== window.location.origin) return; // link externo -> ignora
      } catch {
        // se URL inválida, deixa passar (p.ex. mailto:)
        return;
      }

      // evita interferir em links que já contenham a query
      if (href.includes('?')) return;

      // Previna e navega com a query anexada
      e.preventDefault();
      const final = appendPreservedQuery(href);
      // usa navigate para manter comportamento SPA
      navigate(final, { replace: false });
    };

    document.addEventListener('click', onDocClick);

    // Popstate -> se ao voltar estiver sem query, substitui para adicionar a query
    const onPopState = () => {
      if (!window.location.search && initialQuery) {
        const newUrl = window.location.pathname + initialQuery + window.location.hash;
        history.replaceState(history.state, document.title, newUrl);
      }
    };
    window.addEventListener('popstate', onPopState);

    // cleanup
    return () => {
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('popstate', onPopState);
      history.pushState = originalPush;
      history.replaceState = originalReplace;
    };
  }, [location, navigate]);
}
