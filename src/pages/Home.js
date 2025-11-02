import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../CartContext";
import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({
    men: false,
    women: false,
    kids: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    setLoading(true);
    setError("");
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        const data = res.data.slice(0, 12).map((p, i) => ({
          id: p.id,
          title: p.title,
          price: p.price,
          img: p.image,
          category:
            i % 3 === 0
              ? "men"
              : i % 3 === 1
              ? "women"
              : "kids", // simple mock category
          badge: i % 5 === 0 ? "NEW PRODUCT" : null,
          description: p.description,
        }));
        setProducts(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(() => {
        setError("⚠️ Failed to load products. Please check your connection.");
        setLoading(false);
      });
  }, []);

  // filter logic
  useEffect(() => {
    const active = Object.keys(filters).filter((key) => filters[key]);
    if (active.length === 0) setFiltered(products);
    else {
      setFiltered(
        products.filter((p) => active.includes(p.category))
      );
    }
  }, [filters, products]);

  const handleCheckboxChange = (key) => {
    setFilters({ ...filters, [key]: !filters[key] });
  };

  return (
    <main className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>DISCOVER OUR PRODUCTS</h1>
          <p className="hero-subtext">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam
            doloribus voluptas aliquid numquam alias eveniet voluptatum, sed
            possimus voluptate beatae.
          </p>
        </div>
      </section>

      {/* Filter & Sort Row */}
      <div className="top-row">
        <button
          className="btn-filter"
          onClick={() =>
            document.querySelector(".content")?.classList.toggle("no-filters")
          }
        >
          SHOW FILTER
        </button>
        <div className="spacer" />
        <div className="sort">RECOMMENDED ▾</div>
      </div>

      {/* Loading & Error */}
      {loading && <div className="loading">Loading... ⏳</div>}
      {error && <div className="error">{error}</div>}

      {/* Main Content */}
      <div className="content">
        {/* Sidebar Filters */}
        <aside className="filters" aria-label="filters">
          <div className="filter-count">{filtered.length} ITEMS</div>

          <div className="filter-section">
            <label>
              <input type="checkbox" /> <strong>Customizable</strong>
            </label>
          </div>

          {/* IDEAL FOR */}
          <div className="filter-section">
            <h3>IDEAL FOR</h3>
            <label>
              <input
                type="checkbox"
                checked={filters.men}
                onChange={() => handleCheckboxChange("men")}
              />{" "}
              Men
            </label>
            <label>
              <input
                type="checkbox"
                checked={filters.women}
                onChange={() => handleCheckboxChange("women")}
              />{" "}
              Women
            </label>
            <label>
              <input
                type="checkbox"
                checked={filters.kids}
                onChange={() => handleCheckboxChange("kids")}
              />{" "}
              Baby & Kids
            </label>
          </div>

          {/* Other Static Filters */}
          {["OCCASION", "FABRIC", "PATTERN"].map((t, i) => (
            <div className="filter-section" key={i}>
              <h3>{t}</h3>
              <p>All</p>
            </div>
          ))}
        </aside>

        {/* Product Grid */}
        <section className="product-area">
          {filtered.length === 0 && !loading && (
            <p className="no-products">No products found for selected filters.</p>
          )}
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={addToCart} />
          ))}
        </section>
      </div>
    </main>
  );
}
