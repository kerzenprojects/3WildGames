import useHashRoute from '../hooks/useHashRoute';

function Header() {
  const path = useHashRoute();

  return (
    <header className="header">
      <h1 className="header__logo">3WildGames</h1>
      <nav className="header__nav">
        <a href="#/" aria-current={path === '/' ? 'page' : undefined}>
          Inicio
        </a>
        <a href="#/" aria-current={path === '/' ? 'page' : undefined}>
          Catálogo
        </a>
        <a href="#/carrito" aria-current={path === '/carrito' ? 'page' : undefined}>
          Carrito
        </a>
      </nav>
    </header>
  );
}

export default Header;
