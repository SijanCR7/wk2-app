import React, { useState } from 'react';

function NumberList(props) {
  const numbers = props.numbers;
  const listItems = numbers.map((number, index) => (
    <li key={index}>{number}</li>
  ));
  return <ul>{listItems}</ul>;
}

function ListRenderUsingLoop(props) {
  const numbers = props.numbers;
  const listItems = [];
  for (let i = 0; i < numbers.length; i++) {
    listItems.push(<li key={i}>{numbers[i]}</li>);
  }
  return <ul>{listItems}</ul>;   
}

function App() {
  const [val, setVal] = useState(0);
  const numbers = [1, 2, 3, 4, 5];
  const names = ['Alice', 'Bob', 'Charlie'];

  return (
    <div className="App">
      <NumberList numbers={numbers} />
      <NumberList numbers={names} />

      <h1>Current value: {val}</h1>
      <button onClick={() => setVal(val + 1)}>Increment</button>
      <button onClick={() => setVal(val - 1)}>Decrement</button>

      {val >= 5 && <h3>Value is greater than or equal to 5</h3>}
      {val >= 10 && <h3>Value is greater than or equal to 10</h3>}
      {val > 10 && val < 15 && <h3>Value is between 10 and 15</h3>}
    </div>
  );
}

export default App;
