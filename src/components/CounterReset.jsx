// Task 9: Reset the counter value

import React, { useState } from "react";

function CounterReset() {
    const [count, setCount] = useState(0);

    const handleReset = () => {
        setCount(0); // reset the zero
    };

    return (
    <div>
      <h2>Counter: {count}</h2>

      <button onClick={() => setCount(count + 1)} style={{ marginLeft: "10px", backgroundColor: "green", color: "white" }}>
        Increment
      </button>

      <button onClick={handleReset} style={{ marginLeft: "10px", backgroundColor: "blue", color: "white" }}>
        Reset
      </button>
    </div>
  );
}

export default CounterReset;