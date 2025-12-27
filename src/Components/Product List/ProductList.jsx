import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../ProductCard/ProductCard';
import { useAppContext } from '../Context/Context';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const { isOnline } = useAppContext();

  useEffect(() => {
    const GetProduct = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        setProducts(response.data);
        setFilteredProducts(response.data);

        const uniqueCategories = [
          ...new Set(response.data.map((product) => product.category)),
        ];
        setCategories(uniqueCategories);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    GetProduct();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter((product) => product.category === selectedCategory)
      );
    }
  }, [selectedCategory, products]);

  return (
    <>
      {loading ? (
        <div className="container min-vh-100 d-flex justify-content-center align-items-center">
          <div className="text-center">
            <div
              className="spinner-border text-primary"
              style={{ width: '3rem', height: '3rem' }}
            ></div>
            <h3 className="mt-3">Loading products...</h3>
          </div>
        </div>
      ) : (
        <div className="container py-5">
          <div className="text-center mb-5">
            <h1>Our Products</h1>
            <div
              className={`badge ${
                isOnline ? 'bg-success' : 'bg-danger'
              } fs-6 mt-2`}
            >
              <i
                className={`fas ${isOnline ? 'fa-wifi' : 'fa-wifi-slash'} me-1`}
              ></i>
              {isOnline ? 'Online' : 'Offline'}
            </div>
          </div>

          {/* Category Filter */}
          <div className="d-flex justify-content-center mb-4 flex-wrap">
            <button
              className={`btn m-2 ${
                selectedCategory === 'all'
                  ? 'btn-primary'
                  : 'btn-outline-primary'
              }`}
              onClick={() => setSelectedCategory('all')}
            >
              All Products
            </button>
            {categories.map((category) => (
              <button
                key={category}
                className={`btn m-2 ${
                  selectedCategory === category
                    ? 'btn-primary'
                    : 'btn-outline-primary'
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          <div className="row">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export default ProductList;
