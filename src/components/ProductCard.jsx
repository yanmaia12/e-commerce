import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Eye } from 'lucide-react';
import toast from 'react-hot-toast'; 

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success('Adicionado ao carrinho!'); 
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
      </div>
      
      <div className="category-tag">{product.category}</div>
      <h3 className="product-title">{product.title}</h3>
      
      <div className="product-footer">
        <span className="price">{product.price.toFixed(2)} €</span>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          <Link to={`/product/${product.id}`}>
            <button className="btn-icon" title="Ver Detalhes">
              <Eye size={18} />
            </button>
          </Link>
          
          <button className="btn-icon" onClick={handleAddToCart} title="Adicionar">
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;