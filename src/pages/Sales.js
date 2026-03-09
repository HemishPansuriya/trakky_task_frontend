import React,{useState} from "react";
import API from "../api/api";

function Sales(){

  const [product,setProduct] = useState("");
  const [qty,setQty] = useState("");

  const sellProduct = async ()=>{

    await API.post("sales/",{
      product:product,
      quantity:qty,
      price:100,
      total_price:qty*100
    });

    alert("Product sold");
  };

  return(

    <div>

      <h3>Sell Product</h3>

      <input
      className="form-control"
      placeholder="Product ID"
      onChange={(e)=>setProduct(e.target.value)}
      />

      <input
      className="form-control mt-2"
      placeholder="Quantity"
      onChange={(e)=>setQty(e.target.value)}
      />

      <button className="btn btn-danger mt-2" onClick={sellProduct}>
        Sell
      </button>

    </div>

  );
}

export default Sales;