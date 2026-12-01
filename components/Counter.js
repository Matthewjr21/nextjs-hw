'use client';
import { useState } from 'react';

export default function Counter(props) {
  const [count, setCount] = useState(0);

  function handleClick() {
    let newCount = count + props.increment;

    if (newCount > 10) {
      newCount = 0;
    }

    setCount(newCount);
  }

  return (
    <div style={{ margin: '20px', textAlign: 'center', color: 'black' }}>
      <h2 style={{ color: 'black' }}>Count: {count}</h2>
      <button
        onClick={handleClick}
        style={{
          backgroundColor: props.buttonColor,
          color: 'white',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '5px',
          fontSize: '16px'
        }}
      >
        Add {props.increment}
      </button>
    </div>
  );
}