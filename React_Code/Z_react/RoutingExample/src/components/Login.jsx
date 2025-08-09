import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';
const Login = () => {
  let {newobj}=useParams()
      let navigate = useNavigate();
      let movetohome=()=>{
          navigate("/")
      }

  return (


    <div className="o">
      <form action="">
        <h3 >LogIn Portal -{newobj}</h3>
        <label htmlFor="nm">Name</label>
        <input type="text" placeholder='Enter your UserName'/>
        <label htmlFor="ps">Password</label>
        <input type="password" placeholder="Enter your password" />
        <button onClick={movetohome}>Submit</button>
      </form>
    </div>
  );
}

export default Login