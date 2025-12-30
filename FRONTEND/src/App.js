import './App.css';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import AddProductForm from './components/AddProductForm';
import { useDispatch } from 'react-redux';
import { addProduct } from './redux/productSlice';
import { setProducts } from './redux/productSlice';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3000';

function App() {
  const [currentPage, setCurrentPage] = useState('display');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const dispatch = useDispatch();

  const handleAddProduct = async (product) => {
    try {
      const res = await fetch(`${API_BASE}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      });
      if (!res.ok) throw new Error('Failed to create product');
      const created = await res.json();
      dispatch(addProduct(created));
      setCurrentPage('display');
    } catch (err) {
      console.error(err);
      alert('Error adding product. See console for details.');
    }
  };

  useEffect(() => {
    (async function load() {
      try {
        const res = await fetch(`${API_BASE}/products`);
        if (!res.ok) throw new Error('Failed to fetch products');
        const products = await res.json();
        dispatch(setProducts(products));
      } catch (err) {
        console.error('Could not load products from backend:', err);
      }
    })();
  }, [dispatch]);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setCurrentPage('detail');
  };

  const handleBackFromDetail = () => {
    setSelectedProduct(null);
    setCurrentPage('display');
  };

  return (
    <div className="App">
      <h1>E-Commerce Store</h1>
      {currentPage !== 'detail' && <Navbar setCurrentPage={setCurrentPage} />}
      {currentPage === 'display' && <ProductList onProductClick={handleProductClick} />}
      {currentPage === 'detail' && selectedProduct && (
        <ProductDetail product={selectedProduct} onBack={handleBackFromDetail} />
      )}
      {currentPage === 'add' && <AddProductForm onAddProduct={handleAddProduct} />}
    </div>
  );
}

export default App;
