import { Link } from 'react-router-dom';
import { ShoppingCart, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';

function Navbar() {
  const { cart } = useCart();
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Store size={28} color="#3b82f6" />
        <span className="logo">TechStore.</span>
      </Link>
      
      <Link to="/cart" style={{ textDecoration: 'none' }}>
        <div style={{ position: 'relative', padding: '10px', background: '#f1f5f9', borderRadius: '50%' }}>
          <ShoppingCart size={24} color="#1e293b" />
          {cartItemCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-5px',
              right: '-5px',
              background: '#ef4444',
              color: 'white',
              fontSize: '0.75rem',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              border: '2px solid white'
            }}>
              {cartItemCount}
            </span>
          )}
        </div>
      </Link>
    </nav>
  );
}

export default Navbar;