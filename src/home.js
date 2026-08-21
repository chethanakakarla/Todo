import { useState } from "react";

function App() {
  const [todo, updateTodo] = useState([
    { id: 1, task: "i want to learn python" },
    { id: 2, task: "i want to learn java" },
  ]);
  const [inputVal, setInputVal] = useState("");

  function addMe() {
    if (!inputVal.trim()) return; // Prevent empty items

    updateTodo([
      ...todo,
      {
        id: Date.now(), // Generate unique ID based on timestamp
        task: inputVal,
      },
    ]);
    setInputVal(""); // Clear input box after adding
  }

  function deleteTodo(id) {
    let updatedList = todo.filter((item) => item.id !== id);
    updateTodo(updatedList);
  }

  return (
    <div className="container w-50 mt-5">
      <div className="input-group">
        <input
          className="form-control"
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Enter a task..."
          id="text"
        />
        <button className="btn btn-primary" onClick={addMe} id="but">
          Add
        </button>
      </div>

      <ul className="list-group mt-4">
        {todo.map((item) => (
          <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
            <p className="mb-0">{item.task}</p>
            <button className="btn btn-danger btn-sm" onClick={() => deleteTodo(item.id)}>
              del
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;