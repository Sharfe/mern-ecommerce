import { useEffect, useState, useCallback } from "react";
import api from "../api/axios";
import { useCart } from "../context/CartContext";

export default function Products() {
  const { addToCart } = useCart();

  const [data, setData] = useState({ products: [], page: 1, pages: 1, total: 0 });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(null); // small "added!" confirmation

  // All the filter controls live in state.
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    sort: "newest",
    minPrice: "",
    maxPrice: "",
    minRating: "",
  });
  const [page, setPage] = useState(1);

  // Load category list once for the filter dropdown.
  useEffect(() => {
    api.get("/products/meta/categories").then((res) => setCategories(res.data));
  }, []);

  // Build query params from filters + page and fetch products.
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { ...filters, page, limit: 8 };
      // Drop empty params so the URL stays clean.
      Object.keys(params).forEach((k) => params[k] === "" && delete params[k]);
      const { data } = await api.get("/products", { params });
      setData(data);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  // Debounce: wait 400ms after the last change before calling the API.
  // This stops a request firing on every keystroke in the search box.
  useEffect(() => {
    const t = setTimeout(fetchProducts, 400);
    return () => clearTimeout(t);
  }, [fetchProducts]);

  const onFilter = (e) => {
    setPage(1); // any filter change resets to page 1
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleAdd = (product) => {
    addToCart(product);
    setAdded(product._id);
    setTimeout(() => setAdded(null), 1200);
  };

  return (
    <div className="shop-layout">
      {/* ---- Sidebar filters (like Flipkart's left panel) ---- */}
      <aside className="filters">
        <h3>Filters</h3>

        <label>Category</label>
        <select name="category" value={filters.category} onChange={onFilter}>
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <label>Price range (₹)</label>
        <div className="price-row">
          <input name="minPrice" type="number" placeholder="Min" value={filters.minPrice} onChange={onFilter} />
          <input name="maxPrice" type="number" placeholder="Max" value={filters.maxPrice} onChange={onFilter} />
        </div>

        <label>Minimum rating (quality)</label>
        <select name="minRating" value={filters.minRating} onChange={onFilter}>
          <option value="">Any</option>
          <option value="4">4★ & above</option>
          <option value="4.5">4.5★ & above</option>
        </select>
      </aside>

      {/* ---- Main area: search + sort + grid ---- */}
      <section className="catalog">
        <div className="catalog-top">
          <input
            className="search-box"
            name="search"
            placeholder="Search for products, brands and more"
            value={filters.search}
            onChange={onFilter}
          />
          <select name="sort" value={filters.sort} onChange={onFilter} className="sort-box">
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating_desc">Quality: Top rated</option>
          </select>
        </div>

        <p className="result-count">
          {loading ? "Loading..." : `${data.total} products found`}
        </p>

        <div className="product-grid">
          {data.products.map((p) => (
            <div key={p._id} className="product-card">
              <img src={p.image} alt={p.name} />
              <div className="p-brand">{p.brand}</div>
              <div className="p-name">{p.name}</div>
              <div className="p-rating">★ {p.rating} <span>({p.numReviews})</span></div>
              <div className="p-price">₹{p.price.toLocaleString("en-IN")}</div>
              <button onClick={() => handleAdd(p)}>
                {added === p._id ? "✓ Added" : "Add to Cart"}
              </button>
            </div>
          ))}
        </div>

        {!loading && data.products.length === 0 && (
          <p className="empty">No products match your filters.</p>
        )}

        {/* ---- Pagination ---- */}
        {data.pages > 1 && (
          <div className="pagination">
            <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
            <span>Page {data.page} of {data.pages}</span>
            <button disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        )}
      </section>
    </div>
  );
}
