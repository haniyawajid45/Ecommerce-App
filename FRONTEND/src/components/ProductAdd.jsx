import React, { useState } from 'react';

function ProductAdd({ addProduct }) {
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    image: ''
  });

  const handleChange = (e) => {
    setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addProduct(newProduct);
    setNewProduct({
      name: '',
      description: '',
      price: '',
      image: ''
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="Product Name" value={newProduct.name} onChange={handleChange} required />
      <input type="text" name="description" placeholder="Product Description" value={newProduct.description} onChange={handleChange} required />
      <input type="number" name="price" placeholder="Price" value={newProduct.price} onChange={handleChange} required />
      <input type="url" name="image" placeholder="Image URL" value={newProduct.image} onChange={handleChange} />
      <button type="submit">Add Product</button>
    </form>
  );
}

export default ProductAdd;
