import React from "react";
import ReactDOM from "react-dom/client";
import CartApp from "./CartApp";
import "./styles/cart.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <CartApp />
  </React.StrictMode>
);