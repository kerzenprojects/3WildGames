import './ProductCard.css';
import { formatoCOP, BADGE_CLASS } from '../utils/productFormat';

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <span className={BADGE_CLASS[product.categoria]}>{product.categoria}</span>
      <img
        className="product-card__image"
        src={product.imagen}
        alt={`${product.nombre} para ${product.plataforma}`}
      />
      <div className="product-card__body">
        <h3 className="product-card__name">
          <a className="product-card__link" href={`#/producto/${product.id}`}>
            {product.nombre}
          </a>
        </h3>
        <p className="product-card__platform">{product.plataforma}</p>
        <p className="product-card__price">{formatoCOP.format(product.precio)}</p>
      </div>
    </article>
  );
}

export default ProductCard;
