import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem'; 
import toast from 'react-hot-toast';

function Cart() {
  const { cart, total } = useCart(); 

  const handleCheckout = () => {
    toast.success('Compra realizada com sucesso! 🎉');
  };

  if (cart.length === 0) {
    return <div className="container" style={{ textAlign: 'center', marginTop: '50px' }}><h2>O teu carrinho está vazio 😔</h2></div>;
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: '20px' }}>O Teu Carrinho</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {}
        {cart.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
      <div style={{ marginTop: '30px', textAlign: 'right' }}>
        <h3>Total: <span style={{ color: '#2563eb', fontSize: '1.5rem' }}>{total.toFixed(2)} €</span></h3>
        <button onClick={handleCheckout} className="btn-primary" style={{ marginTop: '10px', fontSize: '1.1rem' }}>Finalizar Compra</button>
      </div>
    </div>
  );
}
export default Cart;