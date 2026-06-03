/*import React from "react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import Home from "./pages/Home";

const Root = () => {
  return (
      <MemoryRouter initialEntries={["/home"]}>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MemoryRouter>
    
  );
};

export default Root;*/
import React from "react";
import { Routes, Route, MemoryRouter } from "react-router-dom";
import { Provider } from "react-redux";
//import store from "./store";
import Home from "./pages/Home";


const Root = () => {   return (     
  //<Provider store={store}>      
    <MemoryRouter initialEntries={["/home"]}>        
      <Routes>          
        <Route path="/home" element={<Home />} />                 
      </Routes>     
    </MemoryRouter>    
  //</Provider>   
); };

export default Root;
