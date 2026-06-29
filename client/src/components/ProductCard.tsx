import React from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  image_url: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div style={styles.card}>
      <img
        src={product.image_url || 'https://via.placeholder.com/300x200?text=IKEA+Product'}
        alt={product.name}
        style={styles.image}
      />
      <div style={styles.content}>
        <h3 style={styles.name}>{product.name}</h3>
        <span style={styles.category}>{product.category}</span>
        <p style={styles.price}>${product.price}</p>
        <button onClick={() => onAddToCart(product.id)} style={styles.addBtn}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  card: { border: '1px solid #e0e0e0', borderRadius: '8px', overflow: 'hidden', transition: 'transform 0.2s', cursor: 'pointer' },
  image: { width: '100%', height: '200px', objectFit: 'cover' },
  content: { padding: '1rem' },
  name: { margin: '0 0 0.5rem', fontSize: '1rem', fontWeight: '600' },
  category: { fontSize: '0.8rem', color: '#666', textTransform: 'uppercase' },
  price: { fontSize: '1.2rem', fontWeight: 'bold', color: '#003399', margin: '0.5rem 0' },
  addBtn: { width: '100%', padding: '0.7rem', backgroundColor: '#003399', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
};

export default ProductCard;
