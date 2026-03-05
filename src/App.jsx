import { useState } from "react";
import "./App.css";
import Button from "./Button";

const TodoItem = (props) => {
  const { todo, toggleDone, handleDelete } = props;
  return (
    <div
      style={{
        flexGrow: 1,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div
        style={{
          flexGrow: 1,
          cursor: "pointer",
          textDecoration: todo.done ? "line-through" : "none",
        }}
        onClick={() => {
          toggleDone();
        }}
      >
        {todo.text}
      </div>
      <Button label="X" onClick={() => handleDelete()} />
    </div>
  );
};

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  return (
    <>
      <div style={{ width: "400px", textAlign: "left" }}>
        <h1>TODOvite</h1>
        <p>Open todos ({todos.filter((t) => !t.done).length})</p>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "200px",
            gap: "8px",
          }}
        >
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleDone={() => {
                setTodos(
                  todos.map((t) =>
                    t.id === todo.id
                      ? {
                          ...t,
                          done: !t.done,
                        }
                      : t,
                  ),
                );
              }}
              handleDelete={() => {
                setTodos(todos.filter((t) => t.id !== todo.id));
              }}
            />
          ))}
        </div>
        <div style={{ marginTop: "16px", display: "flex", gap: "12px" }}>
          <input
            type="text"
            onChange={(e) => setNewTodo(e.target.value)}
            value={newTodo}
          />
          <Button
            disabled={!newTodo}
            label="+"
            onClick={() => {
              setTodos([
                ...todos,
                {
                  id: Date.now(),
                  text: newTodo,
                  done: false,
                },
              ]);
              console.log("clear new todo");
              setNewTodo("");
            }}
          />
        </div>
      </div>
    </>
  );
}

export default App;
