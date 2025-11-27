// Task 3: set count by using state

import React, { useState } from "react";


function CounterExample() {
  const [count, setCount] = useState(0); // state starts at 0

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Counter Example</h1>

      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)} style={{ backgroundColor: "orange" }}>
        Increase
      </button>
    </div>
  );
}

export default CounterExample;