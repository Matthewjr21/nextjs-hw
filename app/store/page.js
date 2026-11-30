'use client';
import { useState, useEffect } from 'react';

export default function StorePage() {
  const [allProducts, setAllProducts] = useState([]);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => {
        setAllProducts(data);
      });
  }, []);

  // Filter products based on search
  let productsToShow = [];
  for (let i = 0; i < allProducts.length; i++) {
    let product = allProducts[i];
    if (product.title.toLowerCase().includes(searchText.toLowerCase())) {
      productsToShow.push(product);
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Store</h1>
      <input
        type="text"
        placeholder="Search by title..."
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        style={{ padding: '8px', width: '300px', marginBottom: '20px' }}
      />

      <table border="1" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Image</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {productsToShow.map(function(product) {
            return (
              <tr key={product.id}>
                <td>{product.title}</td>
                <td><img src={product.image} width="80" /></td>
                <td>${product.price}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}