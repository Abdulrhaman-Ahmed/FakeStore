import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAppContext } from '../Context/Context';

function ProductDetails() {
  const { id } = useParams();
  const { fetchProduct, addToCart, addToFavorites, isInFavorites, isOnline } = useAppContext();

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const getProduct = async () => {
      setLoading(true);
      const product = await fetchProduct(id);
      if (product) {
        setSelectedProduct(product);
        setError(null);
      } else {
        setError('Failed to load product details. Please try again later.');
      }
      setLoading(false);
    };

    getProduct();
  }, [id, fetchProduct]);

  const handleQuantityChange = (type) => {
    if (type === 'increase') {
      setQuantity((prev) => prev + 1);
    } else if (type === 'decrease' && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Error!</h4>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!selectedProduct) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning" role="alert">
          No products available!
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4 mb-5">
      <div className="row mb-5">
        <div className="col-md-6 mb-4">
          <div className="card border-0 shadow-sm">
            <img
              src={selectedProduct.image}
              className="card-img-top p-5"
              alt={selectedProduct.title}
              style={{ height: '500px', objectFit: 'contain' }}
            />
          </div>
        </div>

        <div className="col-md-6">
          <div className="mb-3">
            <span className="badge bg-secondary text-capitalize">
              {selectedProduct.category}
            </span>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="mb-0">{selectedProduct.title}</h2>
            <div className={`badge ${isOnline ? 'bg-success' : 'bg-danger'} fs-6`}>
              <i className={`fas ${isOnline ? 'fa-wifi' : 'fa-wifi-slash'} me-1`}></i>
              {isOnline ? 'Online' : 'Offline '}
            </div>
          </div>

          <div className="d-flex align-items-center mb-3">
            <span className="text-muted">
              ({selectedProduct.rating?.count || 0} reviews)
            </span>
          </div>

          <h3 className="text-primary mb-4">${selectedProduct.price}</h3>

          <p className="text-muted mb-4" style={{ lineHeight: '1.2' }}>
            {selectedProduct.description}
          </p>

          <div className="card bg-light border-0 p-3 mb-4">
            <div className="row">
              <div className="col-6">
                <small className="text-muted d-block">Category</small>
                <strong className="text-capitalize">
                  {selectedProduct.category}
                </strong>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">Quantity</label>
            <div className="input-group" style={{ maxWidth: '150px' }}>
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={() => handleQuantityChange('decrease')}
                disabled={quantity <= 1}
              >
                -
              </button>
              <input
                type="text"
                className="form-control text-center"
                value={quantity}
                readOnly
              />
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={() => handleQuantityChange('increase')}
              >
                +
              </button>
            </div>
          </div>

          <div className="d-grid gap-2">
            <button
              className="btn btn-primary"
              onClick={() => addToCart({ ...selectedProduct, quantity })}
            >
              <i className="fas fa-shopping-cart me-2"></i>
              Add to Cart
            </button>
            <button
              className={`btn ${isInFavorites(selectedProduct.id) ? 'btn-danger' : 'btn-outline-danger'}`}
              onClick={() => addToFavorites(selectedProduct)}
            >
              <i className="fas fa-heart me-2"></i>
              {isInFavorites(selectedProduct.id) ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
            <Link to={'/Products'} className="btn btn-outline-primary mt-2">
              Back to Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
