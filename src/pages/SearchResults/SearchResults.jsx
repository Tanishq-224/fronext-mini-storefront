
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { searchProducts } from "../../services/productService";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import Loader from "../../components/Loader/Loader";
import ErrorState from "../../components/ErrorState/ErrorState";

import styles from "./SearchResults.module.css";

function SearchResults() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const query = searchParams.get("q")?.trim() || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isPageRefresh =
    performance.getEntriesByType("navigation")[0]?.type === "reload";

  useEffect(() => {
    if (isPageRefresh) {
      navigate("/", { replace: true });
      return;
    }

    let isActive = true;

    const fetchResults = async () => {
      if (!query) {
        setProducts([]);
        setError("");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data = await searchProducts(query);

        if (isActive) {
          setProducts(data.list || []);
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || "Failed to search products.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchResults();

    return () => {
      isActive = false;
    };
  }, [query, isPageRefresh, navigate]);

  const retrySearch = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await searchProducts(query);
      setProducts(data.list || []);
    } catch (err) {
      setError(err.message || "Failed to search products.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.heading}>
        <h1>Search Results</h1>

        {query && (
          <p>
            Results for <strong>&quot;{query}&quot;</strong>
          </p>
        )}
      </section>

      {!query ? (
        <p className={styles.empty}>
          Please enter a product name to search.
        </p>
      ) : loading ? (
        <Loader />
      ) : error ? (
        <ErrorState message={error} onRetry={retrySearch} />
      ) : products.length === 0 ? (
        <p className={styles.empty}>
          No products found for &quot;{query}&quot;.
        </p>
      ) : (
        <ProductGrid products={products} />
      )}
    </main>
  );
}

export default SearchResults;
