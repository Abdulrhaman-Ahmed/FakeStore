import React from 'react'
import { Link } from 'react-router-dom'
import { useAppContext } from '../Context/Context'



export default function Navbar(){
  const { cartCount, isOnline } = useAppContext();
  return <>
  <nav className="navbar navbar-expand-lg bg-body-secondary">
  <div className="container">
    <Link className="navbar-brand" to="">
      <h3 className='m-0'>Store</h3>
    </Link>
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0 align-items-center  ">

        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/Products">Products</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/About">About</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/Contact">Contact</Link>
        </li>
      </ul>
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center  ">
          <li className="nav-item">
            <span className="nav-link">
              <i className={`fas ${isOnline ? 'fa-wifi text-success' : 'fa-wifi-slash text-danger'}`}></i>
            </span>
          </li>
          <li className="nav-item">
            <Link className="nav-link position-relative" to="/cart">
              <i className="fas fa-shopping-cart"></i>
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                  <span className="visually-hidden">منتجات في السلة</span>
                </span>
              )}
            </Link>
          </li>
          <li className="nav-item">
          <i className='fa-brands me-2 fa-facebook-f'></i>
          <i className='fa-brands me-2 fa-twitter'></i>
          <i className='fa-brands me-2 fa-whatsapp'></i>
          <i className='fa-brands me-2 fa-linkedin'></i>
        </li>

      </ul>

    </div>
  </div>
</nav>


  </>

}
