// Day 6 Tasks:

// Task 3: 
import React from "react";
import CounterExample from "./components/CounterExample.jsx";
import CounterButton from "./components/CounterButton.jsx";
import NameUpdater from "./components/NameUpdater.jsx";
import UserInfo from "./components/UserInfo.jsx";
import ToggleButton from "./components/ToggleButton.jsx";
import InputExample from "./components/InputExample.jsx";
import CounterReset from "./components/CounterReset.jsx";
import TaskList from "./components/TaskList.jsx";
import AddItemList from "./components/AddItemList.jsx";
import RemoveLastItem from "./components/RemoveLastItem.jsx";
import TaskListConditional from "./components/ListConditional.jsx";

function App() {
    return (
        <div>
            <h2>Task 3:</h2>
            <CounterExample />

            <h2>Task 4:</h2>
            <CounterButton />

            <h2>Task 5:</h2>
            <NameUpdater />

            <h2>Task 6:</h2>
            <UserInfo />

            <h2>Task 7:</h2>
            <ToggleButton />

            <h2>Task 8:</h2>   
            <InputExample />

            <h2>Task 9:</h2>
            <CounterReset />

            <h2>Task 10:</h2>
            <TaskList />

            <h2>Task 11:</h2>
            <AddItemList />

            <h2>Task 12:</h2>
            <RemoveLastItem />

            <h2>Task 13:</h2>
            <TaskListConditional />
        </div>
    );
}

export default App;
