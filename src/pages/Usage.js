import React, { useState } from "react";
import API from "../api/api";

function Usage() {

  const [product, setProduct] = useState("");
  const [qty, setQty] = useState("");

  const useProduct = async () => {

    try {

      await API.post("usage/", {
        product: product,
        quantity: qty,   // ✅ fixed
        used_for: "Salon Service"
      });

      alert("Product used");

      // clear form
      setProduct("");
      setQty("");

    } catch (error) {

      console.log(error.response?.data || error);
      alert("Error using product");

    }

  };

  return (

    <div className="container">

      <h3>Use Product</h3>

      <input
        className="form-control"
        placeholder="Product ID"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
      />

      <input
        className="form-control mt-2"
        placeholder="Quantity"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
      />

      <button
        className="btn btn-warning mt-2"
        onClick={useProduct}
      >
        Use Product
      </button>

    </div>

  );
}

export default Usage;