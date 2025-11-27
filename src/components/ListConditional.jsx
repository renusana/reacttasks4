// Task 13: List Conditional Rendering

import React, { useState } from "react";

function TaskListConditional() {
  const [tasks, setTasks] = useState([]);

  return (
    <div>
      <h2>Tasks</h2>

      {tasks.length === 0 ? (
        <p>List is empty</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      )}

      <button onClick={() => setTasks([...tasks, "New Task"])} style={{ backgroundColor: "green", color: "white" }}>
        Add Task
      </button>
    </div>
  );
}

export default TaskListConditional;
