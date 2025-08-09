import React from "react";
import { useState } from "react";

const StudentLogin = () => {
    let [name,setname]=useState("")
    let [ph,setph]=useState("")
    let [pass,setpass]=useState()
    let handlesubmit=(e)=>{
       e.preventDefault();
        console.log("form submitted..");
        console.log(name,ph,pass);
          setpass("");
          setph("");
          setname("");
   
    }
    let handlename=(e)=>{
        setname(e.target.value)
        
    }
    let handleph=(e)=>{
        setph(e.target.value)
    }
     let handlepass = (e) => {
       setpass(e.target.value);
     };
  return (
    <div className="outer">
      <form action="" onSubmit={handlesubmit}>
        <h1>LogIn Portal</h1>
        <label htmlFor="sn">Enter Name</label>
        <input
          type="text"
          id="sn"
          placeholder="enter your name "
          onChange={handlename}
        />
        <label htmlFor="ph">Enter Number</label>
        <input
          type="number"
          id="ph"
          placeholder="enter your number "
          onChange={handleph}
        />
        <label htmlFor="ps">Enter Password</label>
        <input
          type="password"
          id="ps"
          placeholder="enter your password "
          onChange={handlepass}
        />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default StudentLogin;
