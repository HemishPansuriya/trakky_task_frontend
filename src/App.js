import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Products from "./pages/Products";
import Distributors from "./pages/Distributors";
import Orders from "./pages/Orders";
import Inventory from "./pages/Inventory";
import Sales from "./pages/Sales";
import Usage from "./pages/Usage";

function App() {

  return (
    <BrowserRouter>

      <Navbar/>

      <div className="container mt-4">

        <Routes>

          <Route path="/products" element={<Products/>} />
          <Route path="/distributors" element={<Distributors/>} />
          <Route path="/orders" element={<Orders/>} />
          <Route path="/inventory" element={<Inventory/>} />
          <Route path="/sales" element={<Sales/>} />
          <Route path="/usage" element={<Usage/>} />

        </Routes>

      </div>

    </BrowserRouter>
  );
}

export default App;