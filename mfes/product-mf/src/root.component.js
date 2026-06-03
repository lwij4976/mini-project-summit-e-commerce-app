import React from "react";
import { Routes, Route, MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store";
import Product from "./pages/Product";
import ProductDetails from "./pages/ProductDetails";
import AddProduct from "./pages/AddProduct";

const Root = () => {   return (     
  <Provider store={store}>      
    <MemoryRouter initialEntries={["/products"]}>        
      <Routes>          
        <Route path="/products" element={<Product />} />          
        <Route path="/products/:id" element={<ProductDetails />} />          
        <Route path="/add-product" element={<AddProduct />} />        
      </Routes>     
    </MemoryRouter>    
  </Provider>   ); };

export default Root;