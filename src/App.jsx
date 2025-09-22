import { useState } from "react";
import Header from "./Header";
import './App.css';



function App(){

  const[count,setCount]=useState(0);
  

  return(
    <>
    <Header></Header>
    <div className="title">
      <label >Items in Cart:{count}</label>
      {count>0? <p className="wrapper">Item Added to Cart </p>:<p></p>}
      
    </div>
    <div className="wrapper">
      <button className="ButtonStyle" onClick={()=>setCount(count+1)}>Add Item</button>
      <button className="ButtonStyle" onClick={()=>setCount(0)}>Reset cart</button>

    </div>
    </>
  );
}

export default  App;