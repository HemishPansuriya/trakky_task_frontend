import React, { useEffect, useState } from "react";
import API from "../api/api";

function Products(){

  const [products,setProducts] = useState([]);
  const [name,setName] = useState("");

  const fetchProducts = async () => {
    const res = await API.get("products/");
    setProducts(res.data);
  };

  useEffect(()=>{
    fetchProducts();
  },[]);

  const addProduct = async () => {

    await API.post("products/",{
      name:name,
      sku:Date.now(),
      product_type:"SALE",
      cost_price:100,
      selling_price:150,
      unit:"pcs"
    });

    setName("");
    fetchProducts();
  };

  return(

    <div>

      <h3>Product Menu</h3>

      <input
      className="form-control"
      placeholder="Product name"
      value={name}
      onChange={(e)=>setName(e.target.value)}
      />

      <button className="btn btn-primary mt-2" onClick={addProduct}>
        Add Product
      </button>

      <table className="table mt-4">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>SKU</th>
          </tr>
        </thead>

        <tbody>

          {products.map(p=>(
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.sku}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>

  );
}

export default Products;