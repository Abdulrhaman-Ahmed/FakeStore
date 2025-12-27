import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../Context/Context';

function ProductCard({ product }) {
  const { addToCart, addToFavorites, isInFavorites } = useAppContext();
  return (
    <div className=" col-lg-3 col-md-4 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={product.image}
          className="card-img-top  p-3"
          alt=''
          style={{ height: '200px', objectFit: 'contain' }}
        />
        <div className="card-body d-flex flex-column">
          <h6 className="card-title text-truncate">{product.title}</h6>
          <p className="card-text text-muted small flex-grow-1 text-truncate">
            {product.description}
          </p>

          <h5 className="text-primary mt-auto mb-0">${product.price}</h5>
          <div className="d-flex justify-content-between my-2 ">
            <button
              className={`btn ${isInFavorites(product.id) ? 'btn-danger' : 'btn-outline-danger'}`}
              onClick={() => addToFavorites(product)}
            >
              <i className="fas fa-heart"></i>
            </button>
            <button
              className="btn btn-primary mx-3"
              onClick={() => addToCart(product)}
            >
              <i className="fas fa-shopping-cart"></i> Add to Cart
            </button>
            <Link className="btn btn-outline-primary" to={`/ProductDetails/${product.id}`} >View Details</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
