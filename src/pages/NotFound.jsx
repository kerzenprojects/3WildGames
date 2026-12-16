import { useEffect } from 'react';

function NotFound() {
  useEffect(() => {
    document.title = 'Página no encontrada | 3WildGames';
  }, []);

  return (
    <div>
      <p>Página no encontrada</p>
      <a href="#/">Volver al catálogo</a>
    </div>
  );
}

export default NotFound;
