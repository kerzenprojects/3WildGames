import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import useHashRoute from './hooks/useHashRoute';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import NotFound from './pages/NotFound';

function App() {
  const path = useHashRoute();
  const parts = path.split('/');

  let page;
  if (path === '/') {
    page = <Catalog />;
  } else if (parts[1] === 'producto' && parts[2]) {
    page = <ProductDetail id={parts[2]} />;
  } else {
    page = <NotFound />;
  }

  return (
    <div className="app">
      <Header />
      <main className="app__main">{page}</main>
      <Footer />
    </div>
  );
}

export default App;
