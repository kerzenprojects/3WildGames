import { useEffect, useState } from 'react';

function getPath() {
  const path = window.location.hash.slice(1);
  return path || '/';
}

function useHashRoute() {
  const [path, setPath] = useState(getPath);

  useEffect(() => {
    function handleHashChange() {
      setPath(getPath());
    }

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', 'handleHashChange');
    };
  }, []);

  return path;
}

export default useHashRoute;
