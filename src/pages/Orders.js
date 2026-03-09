import React, { useEffect, useState } from "react";
import API from "../api/api";

function Orders() {

  const [orders, setOrders] = useState([]);
  const [distributors, setDistributors] = useState([]);
  const [products, setProducts] = useState([]);

  const [distributor, setDistributor] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  // Fetch Orders
  const fetchOrders = async () => {
    try {
      const res = await API.get("orders/");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch Distributors
  const fetchDistributors = async () => {
    try {
      const res = await API.get("distributors/");
      setDistributors(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch Products
  const fetchProducts = async () => {
    try {
      const res = await API.get("products/");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchDistributors();
    fetchProducts();
  }, []);

  // Create Order
  const createOrder = async () => {

    try {

      const orderData = {
        distributor: distributor,
        items: [
          {
            product: product,
            quantity: quantity,
            price: price
          }
        ]
      };

      await API.post("orders/", orderData);

      alert("Order created successfully");

      setDistributor("");
      setProduct("");
      setQuantity("");
      setPrice("");

      fetchOrders();

    } catch (error) {

      console.error(error);

      if (error.response) {
        alert(JSON.stringify(error.response.data));
      }

    }
  };

  return (

    <div className="container">

      <h2 className="mb-4">Product Orders</h2>

      <div className="card p-3 mb-4">

        <h4>Create Order</h4>

        {/* Distributor Dropdown */}

        <select
          className="form-control mb-2"
          value={distributor}
          onChange={(e) => setDistributor(e.target.value)}
        >

          <option value="">Select Distributor</option>

          {distributors.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}

        </select>

        {/* Product Dropdown */}

        <select
          className="form-control mb-2"
          value={product}
          onChange={(e) => setProduct(e.target.value)}
        >

          <option value="">Select Product</option>

          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}

        </select>

        <input
          className="form-control mb-2"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          className="form-control mb-2"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button className="btn btn-primary" onClick={createOrder}>
          Create Order
        </button>

      </div>

      {/* Orders Table */}

      <h4>Orders List</h4>

      <table className="table table-bordered">

        <thead>
          <tr>
            <th>ID</th>
            <th>Distributor</th>
            <th>Status</th>
            <th>Total Amount</th>
          </tr>
        </thead>

        <tbody>

          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td>{order.distributor}</td>
              <td>{order.status}</td>
              <td>{order.total_amount}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>

  );
}

export default Orders;