import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./component/Home/Home.jsx";
import Products from "./component/ProductList/Products";
import ProductDetails from "./component/ProdcutDetails/ProductDetails";
import './styles.css';

const App = () => (
  <div>
    <nav className="navbar">
      <Link className="navLink" to="/">Home</Link>
      <Link className="navLink" to="/products">Products</Link>
    </nav>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/:id" element={<ProductDetails />}
      />
    </Routes>
  </div>
);


export default App;
