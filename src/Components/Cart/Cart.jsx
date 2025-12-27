import React from 'react';
import { useAppContext } from '../Context/Context';

export default function Cart() {
  const { cart, removeFromCart, updateCartQuantity, clearCart, cartTotal } =
    useAppContext();

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h1>Your cart is empty</h1>
        <p>You haven't added any products to your cart yet</p>
        <a href="/Products" className="btn btn-primary">
          Shop Now
        </a>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1 className="mb-4">Shopping Cart</h1>

      <div className="row">
        <div className="col-lg-8">
          <div className="card">
            <div className="card-body">
              {cart.map((item) => (
                <div key={item.id} className="row mb-3 align-items-center">
                  <div className="col-md-2">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="img-fluid rounded"
                    />
                  </div>
                  <div className="col-md-4">
                    <h5>{item.title}</h5>
                    <p className="text-muted">${item.price}</p>
                  </div>
                  <div className="col-md-3">
                    <div className="d-flex align-items-center">
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          updateCartQuantity(item.id, item.quantity - 1)
                        }
                      >
                        -
                      </button>
                      <span className="mx-2">{item.quantity}</span>
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() =>
                          updateCartQuantity(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="col-md-2">
                    <h5>${(item.price * item.quantity).toFixed(2)}</h5>
                  </div>
                  <div className="col-md-1">
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Order Summary</h5>
              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <h5>Total:</h5>
                <h5>${cartTotal.toFixed(2)}</h5>
              </div>
              <button className="btn btn-primary w-100 mb-2">Checkout</button>
              <button
                className="btn btn-outline-danger w-100"
                onClick={clearCart}
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
