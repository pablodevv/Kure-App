import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export function useKeepQueryParams() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const savedQuery = sessionStorage.getItem('query_params');

    // Salva a query atual (se existir)
    if (location.search) {
      sessionStorage.setItem('query_params', location.search);
    }
    // Se não houver query na URL, mas há uma salva, adiciona de volta
    else if (savedQuery && !location.search) {
      navigate({
        pathname: location.pathname,
        search: savedQuery
      }, { replace: true });
    }
  }, [location, navigate]);
}
