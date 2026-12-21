
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiSearch, FiShoppingBag } from "react-icons/fi";
import styles from "./Navbar.module.css";

function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) return;

    setQuery("");
    navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <FiShoppingBag />
          <span>Fronext</span>
        </Link>

        <form
          className={styles.searchForm}
          onSubmit={handleSearch}
          role="search"
        >
          <input
            type="search"
            placeholder="Search products..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search products"
          />

          <button
            type="submit"
            aria-label="Search products"
            disabled={!query.trim()}
          >
            <FiSearch />
          </button>
        </form>
      </div>
    </header>
  );
}

export default Navbar;
