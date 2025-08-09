import React from 'react'
import ContextProvider from './context/UserContext'
import User2 from './components/User2';
import User1 from './components/user1';
const App = () => {
  return (
    <>
      <h1>useContext hook</h1>
      <ContextProvider>
        <User1/>
        <User2 />
      </ContextProvider>
    </>
  );
}
export default App