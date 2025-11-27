// Task 4: Update on Button Click

import React, { useState } from "react";

function CounterButton() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1); // updates the state value
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Counter Value: {count}</h2>
      <button onClick={handleClick} style={{ backgroundColor: "blue", color: "white" }}>Increment</button>
    </div>
  );
}

export default CounterButton;
