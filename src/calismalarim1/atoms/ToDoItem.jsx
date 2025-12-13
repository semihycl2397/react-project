import React from "react";

export default function ToDoItem({ items, onDelete }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id} style={{ marginBottom: "10px" }}>
          {item.title} 
          <button 
            onClick={() => onDelete(item.id)} 
            style={{ marginLeft: "10px", color: "red" }}
          >
            Sil
          </button>
        </li>
      ))}
    </ul>
  );
}