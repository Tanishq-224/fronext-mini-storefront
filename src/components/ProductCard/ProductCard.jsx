import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice";
import styles from "./ProductCard.module.css";

function ProductCard({ product }) {
  const image = product.primaryMedia?.mediaUrl;

  return (
    <article className={styles.card}>
      <Link
        to={`/products/${product.slug}`}
        className={styles.link}
        aria-label={`View ${product.name}`}
      >
        <div className={styles.imageWrapper}>
          {image ? (
            <img
              src={image}
              alt={product.name}
              className={styles.image}
              loading="lazy"
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              Image unavailable
            </div>
          )}
        </div>

        <div className={styles.content}>
          <p className={styles.brand}>{product.brand || "Unbranded"}</p>
          <h2 className={styles.name}>{product.name}</h2>
          <p className={styles.price}>
            {formatPrice(product.price?.amount, product.price?.currency)}
          </p>
        </div>
      </Link>
    </article>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    _id: PropTypes.string,
    slug: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    brand: PropTypes.string,
    primaryMedia: PropTypes.shape({
      mediaUrl: PropTypes.string,
    }),
    price: PropTypes.shape({
      amount: PropTypes.number,
      currency: PropTypes.string,
    }),
  }).isRequired,
};

export default ProductCard;