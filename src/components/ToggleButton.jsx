// Task 7: Toggle Boolean State

import React, { useState } from "react";

function ToggleButton() {
  const [isOn, setIsOn] = useState(true);

  const handleToggle = () => {
    setIsOn(!isOn); // toggles true ↔ false
  };

  return (
    <div>
      <h2>Status: {isOn ? "ON" : "OFF"}</h2>
      <button onClick={handleToggle} style={{ backgroundColor: "yellow", color: "black" }} >
        Toggle
      </button>
    </div>
  );
}

export default ToggleButton;
