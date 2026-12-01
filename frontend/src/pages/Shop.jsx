import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { motion } from "motion/react";
import Reveal from "../components/Reveal";

const API_URL = "http://localhost:5080/api/products";

function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [sort, setSort] = useState("default");

  const categories = ["All", "T-Shirts", "Hoodies", "Jackets", "Trousers"];

  // Fetch products from the backend
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch products.");
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // Keep category in sync with URL
  useEffect(() => {
    const urlCategory = searchParams.get("category") || "All";
    setCategory(urlCategory);
  }, [searchParams]);

  // Filtering and sorting
  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "price-low") {
        return a.price - b.price;
      }

      if (sort === "price-high") {
        return b.price - a.price;
      }

      if (sort === "name") {
        return a.name.localeCompare(b.name);
      }

      return 0;
    });

  return (
    <main className="shop-page">

      {/* SHOP HEADER */}
      <section className="shop-header">
        <p className="section-label">THREADLINE COLLECTION 001</p>
        <h1>THE SHOP.</h1>
        <p>
          Discover everyday essentials designed with simplicity,
          comfort and individuality in mind.
        </p>
      </section>

      {/* SHOP CONTROLS */}
      <section className="shop-container">

        <div className="shop-toolbar">

          {/* Search */}
          <div className="shop-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Sorting */}
          <select
            className="sort-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort by: Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A-Z</option>
          </select>

        </div>

        {/* CATEGORIES */}
        <div className="category-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={category === cat ? "category-btn active" : "category-btn"}
              onClick={() => {
                setCategory(cat);

                if (cat === "All") {
                  setSearchParams({});
                } else {
                  setSearchParams({ category: cat });
                }
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PRODUCT COUNT */}
        <div className="products-heading">
          <h2>PRODUCTS</h2>
          <span>{filteredProducts.length} ITEMS</span>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="shop-message">
            <p>Loading collection...</p>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="shop-message error-message">
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <p>Make sure your ASP.NET backend is running.</p>
          </div>
        )}

        {/* EMPTY RESULTS */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="shop-message">
            <h3>No products found</h3>
            <p>Try a different search or category.</p>
          </div>
        )}

        {/* PRODUCT GRID */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="shop-grid">
  {filteredProducts.map((product, index) => (
    <Reveal key={product.id} delay={(index % 3) * 0.08}>
      <motion.article
        className="shop-product-card"
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
      >
        <Link
          to={`/product/${product.id}`}
          className="shop-product-link"
        >
          <div className="shop-product-image">
            <img
              src={product.imageUrl}
              alt={product.name}
              loading="lazy"
            />

            <motion.div
              className="product-view-overlay"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            >
              VIEW PRODUCT
            </motion.div>
          </div>

          <div className="shop-product-info">
            <div>
              <h3>{product.name}</h3>
              <p>{product.category}</p>
            </div>

            <span className="product-price">
              R {Number(product.price).toFixed(2)}
            </span>
          </div>
        </Link>
      </motion.article>
    </Reveal>
  ))}
</div>
        )}

      </section>
    </main>
  );
}

export default Shop;