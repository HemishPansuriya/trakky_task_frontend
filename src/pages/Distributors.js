import React,{useEffect,useState} from "react";
import API from "../api/api";

function Distributors(){

  const [list,setList] = useState([]);
  const [name,setName] = useState("");

  const fetchData = async ()=>{
    const res = await API.get("distributors/");
    setList(res.data);
  };

  useEffect(()=>{
    fetchData();
  },[]);

  const addDistributor = async ()=>{

    await API.post("distributors/",{
      name:name,
      phone:"9999999999"
    });

    setName("");
    fetchData();
  };

  return(

    <div>

      <h3>Distributors</h3>

      <input
      className="form-control"
      value={name}
      onChange={(e)=>setName(e.target.value)}
      placeholder="Distributor name"
      />

      <button className="btn btn-success mt-2" onClick={addDistributor}>
        Add Distributor
      </button>

      <ul className="list-group mt-3">

        {list.map(d=>(
          <li key={d.id} className="list-group-item">
            {d.name}
          </li>
        ))}

      </ul>

    </div>

  );
}

export default Distributors;