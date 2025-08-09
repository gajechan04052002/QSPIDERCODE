
import Signup from "./Components/Signup";
import Login from "./Components/Login";

let App = () => {
  return(
    <div>
      {
        isloggedin && <Home/>
      }
    </div>
  )
};

export default App;
