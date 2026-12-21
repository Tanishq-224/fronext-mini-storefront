
import { useEffect, useState } from "react";
import { getProducts } from "../../services/productService";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import Loader from "../../components/Loader/Loader";
import ErrorState from "../../components/ErrorState/ErrorState";
import styles from "./Home.module.css";

function Home() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const fetchProducts = async (currentPage, append = false) => {
    try {
      setError("");

      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      const data = await getProducts(currentPage, 12);

      setProducts((previous) =>
        append ? [...previous, ...data.list] : data.list
      );

      setHasNextPage(data.pagination?.hasNextPage ?? false);
      setPage(currentPage);
    } catch (err) {
      setError(err.message || "Failed to load products.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
  let isActive = true;

  const loadInitialProducts = async () => {
    try {
      const data = await getProducts(1, 12);

      if (isActive) {
        setProducts(data.list);
        setHasNextPage(data.pagination?.hasNextPage ?? false);
        setPage(1);
      }
    } catch (err) {
      if (isActive) {
        setError(err.message || "Failed to load products.");
      }
    } finally {
      if (isActive) {
        setLoading(false);
      }
    }
  };

  loadInitialProducts();

  return () => {
    isActive = false;
  };
}, []);

  return (
    <main className={styles.home}>
      <section className={styles.heading}>
        <h1>Explore Products</h1>
        <p>Discover products from Fronext Marketplace.</p>
      </section>

      {loading ? (
        <Loader />
      ) : error && products.length === 0 ? (
        <ErrorState
          message={error}
          onRetry={() => fetchProducts(1)}
        />
      ) : (
        <>
          {error && (
            <ErrorState
              message={error}
              onRetry={() => fetchProducts(page + 1, true)}
            />
          )}

          {products.length === 0 ? (
            <p className={styles.empty}>No products found.</p>
          ) : (
            <ProductGrid products={products} />
          )}

          {hasNextPage && (
            <div className={styles.loadMore}>
              <button
                type="button"
                onClick={() => fetchProducts(page + 1, true)}
                disabled={loadingMore}
              >
                {loadingMore ? "Loading..." : "Load More"}
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}

export default Home;
