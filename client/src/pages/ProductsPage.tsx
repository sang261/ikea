import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { api } from '../services/api';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  stock: number;
}

interface ProductsPageProps {
  onAddToCart: (productId: number) => void;
}

const ProductsPage: React.FC<ProductsPageProps> = ({ onAddToCart }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, [selectedCategory, sortBy]);

  const loadProducts = async () => {
    setLoading(true);
    const data = await api.getProducts({
      category: selectedCategory || undefined,
      search: searchQuery || undefined,
      sort: sortBy || undefined,
    });
    setProducts(data);
    setLoading(false);
  };

  const loadCategories = async () => {
    const data = await api.getCategories();
    setCategories(data);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadProducts();
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Our Products</h2>

      <div style={styles.filters}>
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={styles.searchInput}
          />
          <button type="submit" style={styles.searchBtn}>Search</button>
        </form>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={styles.select}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={styles.select}>
          <option value="">Sort By</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
        </select>
      </div>

      {loading ? (
        <p style={styles.loading}>Loading products...</p>
      ) : (
        <div style={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      )}

      {!loading && products.length === 0 && (
        <p style={styles.empty}>No products found.</p>
      )}
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: { maxWidth: '1200px', margin: '0 auto', padding: '2rem' },
  title: { fontSize: '2rem', marginBottom: '1.5rem' },
  filters: { display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' },
  searchForm: { display: 'flex', flex: 1 },
  searchInput: { flex: 1, padding: '0.7rem', border: '1px solid #ddd', borderRadius: '4px 0 0 4px', fontSize: '1rem' },
  searchBtn: { padding: '0.7rem 1.5rem', backgroundColor: '#003399', color: 'white', border: 'none', borderRadius: '0 4px 4px 0', cursor: 'pointer' },
  select: { padding: '0.7rem', border: '1px solid #ddd', borderRadius: '4px', fontSize: '1rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' },
  loading: { textAlign: 'center', fontSize: '1.2rem', color: '#666' },
  empty: { textAlign: 'center', fontSize: '1.2rem', color: '#666' },
};

export default ProductsPage;
