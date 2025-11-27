// Task 6: Use state hooks

import React, { useState } from "react";

function UserInfo() {
  const [name, setName] = useState("John");
  const [age, setAge] = useState(20);

  const updateInfo = () => {
    setName("Peter");
    setAge(27);
  };

  return (
    <div>
      <h2>Name: {name}</h2>
      <h2>Age: {age}</h2>

      <button onClick={updateInfo} style={{ backgroundColor: "blue", color: "white" }}>Update Info</button>
    </div>
  );
}

export default UserInfo;
