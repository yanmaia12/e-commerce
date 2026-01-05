import { Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div style={{ 
      display: 'flex', 
      alignItems: 'center', 
      background: 'white', 
      padding: '15px', 
      borderRadius: '12px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    }}>
      {}
      <img src={item.image} alt={item.title} style={{ width: '60px', height: '60px', objectFit: 'contain', marginRight: '20px' }} />
      
      {}
      <div style={{ flex: 1 }}>
        <h4 style={{ fontSize: '1rem', marginBottom: '5px' }}>{item.title}</h4>
        <p style={{ color: '#666' }}>{item.price.toFixed(2)} €</p>
      </div>

      {}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginRight: '20px' }}>
        <button 
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="btn-icon"
          style={{ width: '30px', height: '30px' }}
          disabled={item.quantity <= 1}
        >
          <Minus size={14} />
        </button>
        
        <span style={{ fontWeight: 'bold', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
        
        <button 
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="btn-icon"
          style={{ width: '30px', height: '30px' }}
        >
          <Plus size={14} />
        </button>
      </div>

      {}
      <button 
        onClick={() => removeFromCart(item.id)} 
        style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', padding: '5px' }}
        title="Remover"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
}

export default CartItem;