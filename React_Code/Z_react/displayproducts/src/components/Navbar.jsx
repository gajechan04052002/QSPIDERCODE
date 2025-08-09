import React from 'react'

const Navbar = () => {
  return (
    <div className="nav">
      <h1>Shoping App</h1>
      <div>
        <input type="text" placeholder="search products here.." />
        <button>search</button>
      </div>
    </div>
  );
}

export default Navbar