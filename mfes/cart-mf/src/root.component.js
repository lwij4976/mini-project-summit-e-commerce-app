import React from "react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
//import store from "./store";
import CartApp from "./CartApp";

const Root = () => {
  return (
    //<Provider store={store}> 
      <MemoryRouter initialEntries={["/cart"]}>
        <Routes>
          <Route path="/cart" element={<CartApp />} />
        </Routes>
      </MemoryRouter>
    //</Provider>
  );
};

export default Root;


