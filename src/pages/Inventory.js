import React,{useEffect,useState} from "react";
import API from "../api/api";

function Inventory(){

  const [inventory,setInventory] = useState([]);

  const fetchInventory = async ()=>{

    const res = await API.get("inventory/");
    setInventory(res.data);
  };

  useEffect(()=>{
    fetchInventory();
  },[]);

  return(

    <div>

      <h3>Inventory</h3>

      <table className="table">

        <thead>
          <tr>
            <th>Product</th>
            <th>Stock</th>
          </tr>
        </thead>

        <tbody>

          {inventory.map(i=>(
            <tr key={i.id}>
              <td>{i.product}</td>
              <td>{i.quantity_available}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>

  );
}

export default Inventory;