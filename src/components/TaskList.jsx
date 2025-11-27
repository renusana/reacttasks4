// Task 10: State with Arrays

import React, { useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState(["Prepare For Exam", "Completed Home Work", "Prepare for Practical"]);

  return (
    <div>
      <h2>Task List</h2>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
