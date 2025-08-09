import React from 'react'
import { useMyhook } from '../context/UserContext'

const User2 = () => {
    let {age,decrement,num}=useMyhook()
  return (
    <div>
        <h1>User2</h1>
        <h2>This is my age :{age}</h2>
        <button onClick={decrement}>decrement</button>
    </div>
  )
}

export default User2