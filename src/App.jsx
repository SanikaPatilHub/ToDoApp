import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Button, ListGroup } from "react-bootstrap";
function App() {
  const [task, SetTask] = useState("");
  const [list, setList] = useState([]);

  const handleSubmit = () => {
    if (!task.trim()) return;
    const updateList = [...list, task];
    setList(updateList);
    console.log("first", updateList);
    SetTask("");
  };
  const editTask = (index) => {
    const update = prompt("edit task", list[index]);
    if (update && update.trim()) {
      const updateList = [...list];
      updateList[index] = update;
      setList(updateList);
      console.log("edit", updateList);
    }
  };

  const deleteTask = (index) => {
    if (confirm("Are you sure?")) {
      const updatedList = list.filter((_, i) => i !== index);
      setList(updatedList);
      alert("data was deleted")
    }
  };

  return (
    <>
      <h1 className="header">To Do App</h1>
      <form>
        <input
          type="text"
          className="input"
          value={task}
          onChange={(e) => SetTask(e.target.value)}
        />
        <Button variant="warning" className="btn1" onClick={handleSubmit}>
          Add
        </Button>
      </form>
      <ul className="list">
        <ListGroup className="mt-3">
          {list.map((t, index) => (
            <ListGroup.Item
              key={index}
              className="d-flex justify-content-between align-items-center"
            >
              {t}
              <button
                onClick={() => editTask(index)}
                className="ME-2 btn2"
                style={{ backgroundColor: "red" }}
              >
                Edit
              </button>

              <button
                onClick={() => deleteTask(index)}
                className="ME-2 btn3"
                style={{ backgroundColor: "blue", color: "white" }}
              >
                Delete
              </button>
            </ListGroup.Item>
          ))}
        </ListGroup>
      </ul>
    </>
  );
}

export default App;
