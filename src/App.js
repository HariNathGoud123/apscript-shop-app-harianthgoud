import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import CartPage from './pages/Cart';
import { CartProvider } from './CartContext';
import Header from "./components/Header";
import Footer from "./components/Footer";
export default function App(){
  return (
    <CartProvider>
      <Router>
        <Header/>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/product/:id' element={<ProductDetails />} />
          <Route path='/cart' element={<CartPage />} />
        </Routes>
        <Footer/>
      </Router>
    </CartProvider>
  );
}