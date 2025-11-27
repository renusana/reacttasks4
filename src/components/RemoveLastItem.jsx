// Task 12: Remove the last item from the list

import React, { useState } from "react";

function RemoveLastItem() {
  const [items, setItems] = useState(["Apple", "Grapes", "Orange"]);

  const removeLastItem = () => {
    setItems(items.slice(0, -1)); // removes the last item
  };

  return (
    <div>
      <h2>Items:</h2>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <button onClick={removeLastItem} style={{ backgroundColor: "red", color: "white" }}>Remove</button>
    </div>
  );
}

export default RemoveLastItem;
