import  { createContext,useContext, useState } from 'react'
// step 1: we have to create one context :


export const UserContext =createContext();


// step 2: create provider and Export:

let ContextProvider =({children})=>{
    let [num, setnum] = useState(0);
    let increment = () => {
      setnum(num + 1);
    };
    let decrement = () => {
      setnum(num -1);
    };
    return (
      <>
        <UserContext.Provider
          value={{
            sname: "mani anna",
            age: 10,
            phno: 7550048737,
            increment,
            num,
            decrement,
          }}
        >
          {children}
        </UserContext.Provider>
      </>
    );
}
export const useMyhook=()=>{
    let p = useContext(UserContext)
    return p
}
export default ContextProvider 