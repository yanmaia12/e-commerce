import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useCart } from '../context/CartContext';
import { ArrowLeft, Star, ShoppingBag, Check } from 'lucide-react';
import toast from 'react-hot-toast';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await api.getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error("Erro:", error);
        toast.error("Erro ao carregar produto.");
      } finally {
        setLoading(false);
      }
    };
    loadProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success((
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>Adicionado ao carrinho!</span>
      </div>
    ), {
      icon: '🛍️',
      style: { borderRadius: '10px', background: '#333', color: '#fff' }
    });
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
      <div style={{ width: '40px', height: '40px', border: '3px solid #f3f3f3', borderTop: '3px solid #3b82f6', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!product) return <div className="container">Produto não encontrado.</div>;

  return (
    <div className="container">
      {}
      <Link to="/" className="btn-back">
        <ArrowLeft size={20} />
        Voltar para a loja
      </Link>

      <div className="detail-container">
        {}
        <div className="detail-image-box">
          <img src={product.image} alt={product.title} className="detail-img" />
        </div>

        {}
        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          
          <h1 className="detail-title">{product.title}</h1>

          {}
          <div className="detail-rating">
            <Star fill="#fbbf24" stroke="none" size={20} />
            <span>{product.rating?.rate}</span>
            <span style={{ color: '#9ca3af', fontWeight: 400 }}>({product.rating?.count} avaliações)</span>
          </div>

          <p className="detail-price">{product.price.toFixed(2)} €</p>
          
          <p className="detail-description">{product.description}</p>

          <div style={{ marginTop: '1rem', display: 'flex', gap: '15px' }}>
            <button 
              onClick={handleAddToCart} 
              className="btn-primary" 
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '1.1rem' }}
            >
              <ShoppingBag size={22} />
              Adicionar ao Carrinho
            </button>
          </div>
          
          {}
          <div style={{ marginTop: '10px', fontSize: '0.9rem', color: '#64748b', display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Check size={16} color="green" /> Entrega Grátis para Portugal
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Check size={16} color="green" /> Stock Disponível
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;