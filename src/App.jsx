import { useState } from "react";
import Button from "react-bootstrap/Button";
import "bootstrap/dist/css/bootstrap.min.css";

function TodoList({ todos, deleteTodo }) {
  console.log(todos);
  return (
    <ul>
      {todos.map((todo, index) => {
        return <li key={index}>{todo}<Button variant="danger" className="ms-2" onClick={() => deleteTodo(index)}>Delete</Button></li>;
      })}
    </ul>
  );
}

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  function deleteTodo(index) {
    const result = todos.filter((todo, i) => i !== index);
    setTodos(result);
  }

  function addTodo() {
    setTodos([...todos, newTodo]); // todos = []
    // newTodo = "Add a todo"  // setTodos([...[], "Add a todo"]);
    // setTodos(["Add a todo"]);
    // todos = ["Add a todo"]
    setNewTodo("");
  }
  return (
    <div className="m-3">
      <input type="text" value={newTodo} onChange={(event) => setNewTodo(event.target.value)} />
      <Button variant="primary" className="ms-3" onClick={addTodo}>Add</Button>
      <TodoList todos={todos} deleteTodo={deleteTodo} />
    </div>
  );
}


export default App;