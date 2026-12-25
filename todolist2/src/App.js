
import { useState } from "react";
import "./App.css";

function App() {
  const [todo, setTodo] = useState([]);

  function handleAddTodo(item) {
    setTodo((ele) => [...ele, item]);
  }
   function handleDelete(id) {
    setTodo((cur) => cur.filter((ele) => ele.id !== id));
  }

  return (
    <div className="App">
      <Form onAddTodo={handleAddTodo} />
      <PackingList todo={todo} handleDelete={handleDelete} />
    </div>
  );
}

function Form({ onAddTodo }) {
  const [action, setAction] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!action.trim()) return;

    const newTodo = {
      action: action,
      packed: false,
      id: Date.now(),
    };

    onAddTodo(newTodo);
    setAction("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Todo List</h1>

      <input
        type="text"
        placeholder="Add to list"
        value={action}
        onChange={(e) => setAction(e.target.value)}
      />

      <button type="submit">Add</button>
      <h2>Task list</h2>
    </form>
  );
}

function PackingList({ todo , handleDelete}) {
  return (
    <div className="todos">
      <ul>
        {todo.map((obj) => (
          <Todo obj={obj} key={obj.id} handleDelete={handleDelete} />
        ))}
      </ul>
    </div>
  );
}


function Todo({ obj , handleDelete}) {
  return (
    <li >
      <span >
        {obj.action} 
      </span>
      <button  onClick={() => handleDelete(obj.id)}>❌</button>
    </li>
  );
}


export default App;
