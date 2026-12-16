import { useEffect } from 'react';
import useProducts from '../hooks/useProducts';
import { formatoCOP, BADGE_CLASS } from '../utils/productFormat';
import './ProductDetail.css';

function ProductDetail({ id }) {
  const { products, loading, error } = useProducts();
  const product = products.find((p) => p.id === Number(id));

  useEffect(() => {
    document.title = product ? `${product.nombre} | 3WildGames` : '3WildGames';
  }, [product]);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p role="alert">Error: {error}</p>;

  if (!product) {
    return (
      <div>
        <p>Producto no encontrado</p>
        <a href="#/">Volver al catálogo</a>
      </div>
    );
  }

  return (
    <div>
      <a className="product-detail__back" href="#/">
        ← Volver al catálogo
      </a>
      <article className="product-detail">
        <img
          className="product-detail__image"
          src={product.imagen}
          alt={`${product.nombre} para ${product.plataforma}`}
        />
        <div className="product-detail__info">
          <span className={BADGE_CLASS[product.categoria]}>{product.categoria}</span>
          <h2 className="product-detail__name">{product.nombre}</h2>
          <p className="product-detail__platform">{product.plataforma}</p>
          <p className="product-detail__price">{formatoCOP.format(product.precio)}</p>
          <p className="product-detail__description">{product.descripcion}</p>
        </div>
      </article>
    </div>
  );
}

export default ProductDetail;
