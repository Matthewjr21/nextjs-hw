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
    <div style={{ padding: '20px', backgroundColor: 'white', minHeight: '100vh', color: 'black' }}>
      <h1 style={{ color: 'black' }}>Store</h1>
      <input
        type="text"
        placeholder="Search by title..."
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        style={{ padding: '8px', width: '300px', marginBottom: '20px', color: 'black', backgroundColor: 'white', border: '1px solid black' }}
      />

      <table style={{ borderCollapse: 'collapse', width: '100%', color: 'black', border: '1px solid black' }}>
        <thead>
          <tr>
            <th style={{ padding: '12px', backgroundColor: '#eeeeee', textAlign: 'left', color: 'black', border: '1px solid black' }}>Title</th>
            <th style={{ padding: '12px', backgroundColor: '#eeeeee', color: 'black', border: '1px solid black' }}>Image</th>
            <th style={{ padding: '12px', backgroundColor: '#eeeeee', color: 'black', border: '1px solid black' }}>Price</th>
          </tr>
        </thead>
        <tbody>
          {productsToShow.map(function(product) {
            return (
              <tr key={product.id}>
                <td style={{ padding: '12px', color: 'black', border: '1px solid black' }}>{product.title}</td>
                <td style={{ padding: '12px', textAlign: 'center', color: 'black', border: '1px solid black' }}>
                  <img src={product.image} alt={product.title} width="80" />
                </td>
                <td style={{ padding: '12px', color: 'black', border: '1px solid black' }}>${product.price}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}