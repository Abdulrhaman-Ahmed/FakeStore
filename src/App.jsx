import React from 'react';
import Layout from './Components/Layout/Layout';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ProductList from './Components/Product List/ProductList';
import NotFound from './Components/NotFound/NotFound';
import About from './Components/About/About';
import Contact from './Components/Contact/Contact';
import ProductCard from './Components/ProductCard/ProductCard';
import Home from './Components/Home/Home';
import ProductDetails from './Components/ProductDetails/ProductDetails';
import Cart from './Components/Cart/Cart';
import { AppProvider } from './Components/Context/Context';

const MyRouter = createBrowserRouter([
  {
    path: '',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'Products', element: <ProductList /> },
      { path: 'ApiProducts', element: <ProductCard /> },
      { path: 'About', element: <About /> },
      { path: 'Contact', element: <Contact /> },
      { path: 'ProductDetails/:id', element: <ProductDetails /> },
      { path: 'cart', element: <Cart /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
export default function App() {
  return (
    <AppProvider>
      <RouterProvider router={MyRouter} />
    </AppProvider>
  );
}
