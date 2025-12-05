import React, { useState, useEffect } from "react";
import TodoInput from "./components/molecules/TodoInput";
import TodoList from "./components/organisms/TodoList";

export default function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then((res) => res.json())
      .then((data) => {
        const titles = data.map((item) => item.title);
        setTodos(titles);
      });
  }, []);

  const addTodo = (text) => {
    setTodos((prev) => [...prev, text]);
  };

  const deleteTodo = (index) => {
    setTodos((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div style={{ width: 400, margin: "40px auto" }}>
      <h2>Todo App</h2>
      <TodoInput onAdd={addTodo} />
      <TodoList items={todos} onDelete={deleteTodo} />
    </div>
  );
}
