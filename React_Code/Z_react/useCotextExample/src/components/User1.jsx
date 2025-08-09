import React from 'react'
import { useMyhook } from '../context/UserContext'


const User1 = () => {
  let { sname,increment,num } = useMyhook();
  return (
    <div>
        <h1>User1</h1>
        <h2> he is :{sname}</h2>
        <h2>num is:{num}</h2>
        <button onClick={increment}>increment</button>
    </div>
  )
}

export default User1