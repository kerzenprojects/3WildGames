import ProductCard from '../components/ProductCard';
import useProducts from '../hooks/useProducts';
import { useEffect } from 'react';

function Catalog() {
  const { products, loading, error } = useProducts();

  useEffect(() => {
    document.title = '3WildGames';
  }, []);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p role="alert">Error: {error}</p>;

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default Catalog;
