import React from 'react';

function Navbar({ setCurrentPage }) {
  return (
    <div className="navbar">
      <button onClick={() => setCurrentPage('display')}>Products</button>
      <button onClick={() => setCurrentPage('add')}>Add Product</button>
    </div>
  );
}

export default Navbar;
