import About from "./component/About";
import Home from "./component/Home";
import Navbar from "./component/Navbar";
let App = () => {
  return (
    <div>
      <Navbar/>
      <h1>i am app component</h1>
      <hr />
      <Home />
      <hr />
      <About />
      
    </div>
  );
};
export default App;
