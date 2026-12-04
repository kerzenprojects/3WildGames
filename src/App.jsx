import ProductCard from './components/ProductCard';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import useProducts from './hooks/useProducts';

function App() {
  const { products, loading, error } = useProducts();

  if (loading) return <p>Cargando...</p>;
  if (error) return <p role="alert">Error: {error}</p>;

  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
