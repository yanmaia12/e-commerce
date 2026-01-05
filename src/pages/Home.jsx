import { useEffect, useState } from 'react';
import { api } from '../services/api';
import ProductCard from '../components/ProductCard';
import { Search } from 'lucide-react'; 

const categoryTranslations = {
  "electronics": "Eletrônicos",
  "jewelery": "Joalheria",
  "men's clothing": "Roupa Masculina",
  "women's clothing": "Roupa Feminina"
};

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const loadData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          api.getProducts(),
          api.getCategories()
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Erro:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
      <div style={{ width: '40px', height: '40px', border: '3px solid #f3f3f3', borderTop: '3px solid #3b82f6', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
      <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
    </div>
  );

  return (
    <div className="container">
      {}
      <div style={{ 
        marginBottom: '40px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '20px',
        background: 'white',
        padding: '20px',
        borderRadius: '16px',
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
      }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: '700', color: '#0f172a' }}>
          Explore a nossa Coleção
        </h1>
        
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
          {}
          <div style={{ flex: 1, position: 'relative', minWidth: '250px' }}>
            <input 
              type="text" 
              className="search-input"
              placeholder="O que procura hoje?" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '45px' }} 
            />
            {}
            <Search size={20} color="#94a3b8" style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
          </div>

          {}
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="search-input" 
            style={{ flex: '0 0 200px', cursor: 'pointer' }}
          >
            <option value="all">Todas as Categorias</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {}
                {categoryTranslations[cat] || cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {}
      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div style={{ colSpan: 'full', textAlign: 'center', padding: '40px', color: '#64748b' }}>
            <p>Nenhum produto encontrado com esses critérios.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;