import React from "react";
import Home from "./components/Home";
import { BrowserRouter, Routes, Route,Link } from "react-router-dom";
import About from "./components/About";
import Career from "./components/Career";
import Login from "./components/Login";
import Footer from "./components/Footer";
const App = () => {
  let user = "Dheeran";
  return (
    <div>
      
      <BrowserRouter>
        <div className="outer">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/About">About</Link>{" "}
            </li>
            <li>
              <Link to="/Career">Career</Link>
            </li>
            <li>
              <Link to={`/Login/${user}`}>Login</Link>
            </li>
          </ol>
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Career" element={<Career />} />
          <Route path="/Login/:newobj" element={<Login />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </div>
  );
};

export default App;
