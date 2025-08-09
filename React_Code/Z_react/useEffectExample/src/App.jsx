import React, { useState } from "react";
import Hello from "./components/useEffects";
const App = () => {
  let [count, setcount] = useState(0);
  let increase = () => {
    setcount(count + 1);
        {
          count >= 10 && setpara("limit crossed...!");
        }
    
  };

  let Decrease = () => {
    setcount(count - 1);
    {
      count <= 10 && setpara("Again come to your limit ");
    }
  };

  let [para,setpara]=useState("not reach 10");


  let [con,setcon]=useState(" hi")
  setcon("i am Gajendiran")


  // useEffect(()=>{
  //   console.log("I am Normal useEffect");
  // })

  // useEffect(()=>{
  //   console.log("i will give output only one time ....");
  // },[])

  // useEffect(()=>{
  //   console.log("hello i am useEffect with dependency");
  // },[num])

  // let mynum =20
  // let increase =()=>{
  //   mynum =mynum+1;
  //}

  return (
    <div>
      <Hello />
      <button>
        <h2>Count is :{count}</h2>
      </button>
      <br />
      <button onClick={increase}>Increase button</button>
      <button onClick={Decrease}>Decrease button</button>
      <h3>Content is : {para}</h3>


      <button onclick={con} >Incrementer click me</button><br />
      <p>{content}</p>

      <label htmlFor="nm">Name</label>
      <input type="text" id="nm" tabIndex={0} /><br />
      <label htmlFor="ps">Password</label>
      <input type="text" id="ps" tabIndex={0} />
    </div>
  );
};

export default App;
