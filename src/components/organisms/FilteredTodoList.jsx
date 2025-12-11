import React from "react";
import TodoItem from "../atoms/TodoItem";

export default function FilteredTodoList({ items }) {
  return (
    <ul>
      {items.map((item, index) => (
        <TodoItem
          key={index}
          text={item.title}
        />
      ))}
    </ul>
  );
}
