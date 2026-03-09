import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand" to="/">Salon Inventory</Link>

        <div className="navbar-nav">

          <Link className="nav-link" to="/products">Products</Link>
          <Link className="nav-link" to="/distributors">Distributors</Link>
          <Link className="nav-link" to="/orders">Orders</Link>
          <Link className="nav-link" to="/inventory">Inventory</Link>
          <Link className="nav-link" to="/sales">Sales</Link>
          <Link className="nav-link" to="/usage">Usage</Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;