// Task 11: Add Item to List

import React, { useState } from "react";

function AddItemList() {
  const [items, setItems] = useState(["Burger", "Pizza"]);

  const addItem = () => {
    setItems([...items, "Fried Rice"]); // adds a new item
  };

  return (
    <div>
      <h2>Item List</h2>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <button onClick={addItem} style={{ backgroundColor: "orange", color: "white" }}>New Item</button>
    </div>
  );
}

export default AddItemList;
