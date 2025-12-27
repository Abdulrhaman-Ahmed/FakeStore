import React from 'react';
import { useAppContext } from '../Context/Context';

export default function Home() {
  const { isOnline } = useAppContext();

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1>Welcome to Our Store</h1>
        <div
          className={`badge ${isOnline ? 'bg-success' : 'bg-danger'} fs-6 mt-2`}
        >
          <i
            className={`fas ${isOnline ? 'fa-wifi' : 'fa-wifi-slash'} me-1`}
          ></i>
          {isOnline ? 'Online' : 'Offline'}
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <i className="fas fa-shopping-bag fa-3x text-primary mb-3"></i>
              <h5 className="card-title">Wide Product Range</h5>
              <p className="card-text">
                We offer a wide range of high-quality products at competitive
                prices
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <i className="fas fa-shipping-fast fa-3x text-success mb-3"></i>
              <h5 className="card-title">Fast Shipping</h5>
              <p className="card-text">
                We ensure quick delivery for all orders in the shortest possible
                time
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <i className="fas fa-shield-alt fa-3x text-danger mb-3"></i>
              <h5 className="card-title">Safe & Reliable</h5>
              <p className="card-text">
                We guarantee the security of your data and financial
                transactions
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-5">
        <a href="/Products" className="btn btn-primary btn-lg">
          Shop Now
        </a>
      </div>
    </div>
  );
}
