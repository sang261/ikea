import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProductsPage from './pages/ProductsPage';
import { api } from './services/api';

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = async (productId: number) => {
    try {
      await api.addToCart(productId);
      setCartCount((prev) => prev + 1);
      alert('Added to cart!');
    } catch (error) {
      alert('Please login to add items to cart');
    }
  };

  return (
    <AuthProvider>
      <div className="App">
        <Navbar onCartClick={() => {}} cartCount={cartCount} />
        <ProductsPage onAddToCart={handleAddToCart} />
      </div>
    </AuthProvider>
  );
}

export default App;
