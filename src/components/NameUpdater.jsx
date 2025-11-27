// Task 5: Update Name on button click

import React, { useState } from "react";

function NameUpdater() {
  const [name, setName] = useState("Guest"); // initial name

  const updateName = () => {
    setName("Prasanna"); // update the name on button click
  };

  return (
    <div>
      <h2>User Name: {name}</h2>
      <button onClick={updateName} style={{ backgroundColor: "green", color: "white" }}>Change Name</button>
    </div>
  );
}

export default NameUpdater;
