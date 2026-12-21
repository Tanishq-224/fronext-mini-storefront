
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiStar, FiShield } from "react-icons/fi";
import { getProductBySlug } from "../../services/productService";
import { formatPrice } from "../../utils/formatPrice";
import Loader from "../../components/Loader/Loader";
import ErrorState from "../../components/ErrorState/ErrorState";

import styles from "./ProductDetails.module.css";

function ProductDetails() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);

        const data = await getProductBySlug(slug);

        if (isActive) {
          setProduct(data);
          setSelectedImage(
            data.gallery?.find((image) => image.isPrimary)?.mediaUrl ||
              data.gallery?.[0]?.mediaUrl ||
              ""
          );
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || "Unable to load product details.");
        }
      } finally {
        if (isActive) setLoading(false);
      }
    };

    fetchProduct();

    return () => {
      isActive = false;
    };
  }, [slug]);

  if (loading) return <Loader />;

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={() => window.location.reload()}
      />
    );
  }

  if (!product) {
    return <p>Product not found.</p>;
  }

  const gallery = product.gallery?.filter(
    (image) => image.mediaType === "image"
  ) || [];

  return (
    <main className={styles.details}>
      <Link to="/" className={styles.backLink}>
        <FiArrowLeft />
        <span>Back to products</span>
      </Link>

      <section className={styles.productLayout}>
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            {selectedImage ? (
              <img src={selectedImage} alt={product.name} />
            ) : (
              <p>Image unavailable</p>
            )}
          </div>

          {gallery.length > 1 && (
            <div className={styles.thumbnails}>
              {gallery.map((image) => (
                <button
                  key={image._id}
                  type="button"
                  onClick={() => setSelectedImage(image.mediaUrl)}
                  className={
                    selectedImage === image.mediaUrl
                      ? styles.activeThumbnail
                      : ""
                  }
                  aria-label="View product image"
                >
                  <img src={image.mediaUrl} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.info}>
          <p className={styles.brand}>{product.brand}</p>

          <h1>{product.name}</h1>

          <div className={styles.rating}>
            <FiStar />
            <span>{product.ratings?.average ?? "N/A"}</span>
            <span>({product.ratings?.count ?? 0} reviews)</span>
          </div>

          <div className={styles.priceBlock}>
            <span className={styles.price}>
              {formatPrice(product.price?.amount, product.price?.currency)}
            </span>

            {product.price?.compareAt > product.price?.amount && (
              <span className={styles.comparePrice}>
                {formatPrice(
                  product.price.compareAt,
                  product.price.currency
                )}
              </span>
            )}
          </div>

          <p className={styles.sku}>SKU: {product.sku}</p>

          <div className={styles.stock}>
            {product.inventory?.quantity > 0
              ? `${product.inventory.quantity} units in stock`
              : "Stock unavailable"}
          </div>

          {product.warranty?.isAvailable && (
            <div className={styles.warranty}>
              <FiShield />
              <span>
                {product.warranty.duration}{" "}
                {product.warranty.durationUnit} warranty
              </span>
            </div>
          )}

          {product.description && (
            <div className={styles.description}>
              <h2>Product Description</h2>
              <div
                dangerouslySetInnerHTML={{ __html: product.description }}
              />
            </div>
          )}
        </div>
      </section>

      {product.specifications?.length > 0 && (
        <section className={styles.specifications}>
          <h2>Specifications</h2>

          <div className={styles.specificationList}>
            {product.specifications.map((specification) => (
              <div
                className={styles.specification}
                key={specification.filterKey || specification.key}
              >
                <span>{specification.key}</span>
                <strong>{specification.value}</strong>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default ProductDetails;
