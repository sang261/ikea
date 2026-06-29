import React from 'react';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onCartClick: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onCartClick, cartCount }) => {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <h1 style={styles.logoText}>IKEA</h1>
      </div>
      <div style={styles.links}>
        <a href="/" style={styles.link}>Home</a>
        <a href="/products" style={styles.link}>Products</a>
      </div>
      <div style={styles.actions}>
        <button onClick={onCartClick} style={styles.cartBtn}>
          🛒 Cart ({cartCount})
        </button>
        {isAuthenticated ? (
          <div style={styles.userArea}>
            <span style={styles.userName}>Hi, {user?.name}</span>
            <button onClick={logout} style={styles.logoutBtn}>Logout</button>
          </div>
        ) : (
          <a href="/login" style={styles.loginBtn}>Login</a>
        )}
      </div>
    </nav>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 2rem', backgroundColor: '#003399', color: 'white' },
  logo: { cursor: 'pointer' },
  logoText: { margin: 0, fontSize: '1.8rem', fontWeight: 'bold', color: '#FFDA1A' },
  links: { display: 'flex', gap: '1.5rem' },
  link: { color: 'white', textDecoration: 'none', fontSize: '1rem' },
  actions: { display: 'flex', alignItems: 'center', gap: '1rem' },
  cartBtn: { background: '#FFDA1A', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  userArea: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  userName: { fontSize: '0.9rem' },
  logoutBtn: { background: 'transparent', border: '1px solid white', color: 'white', padding: '0.3rem 0.8rem', borderRadius: '4px', cursor: 'pointer' },
  loginBtn: { color: 'white', textDecoration: 'none', border: '1px solid white', padding: '0.3rem 0.8rem', borderRadius: '4px' },
};

export default Navbar;
