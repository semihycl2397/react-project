import React from "react";
import ToDoItem from "../atoms/ToDoItem";
import SearchInput from "../molecules/SearchInput";

export default function TodoList({ items, onAdd, onDelete, onSearch }) {
  return (
    <div style={{ padding: "20px", border: "1px solid #ddd" }}>
      <h2>Yapılacaklar Listesi</h2>
      
      <input 
        type="text" 
        placeholder="Listede ara..." 
        onChange={(e) => onSearch(e.target.value)}
    />

      <SearchInput onMissionAdd={onAdd} />
      
      <hr />
      {items.length > 0 ? (
        <ToDoItem items={items} onDelete={onDelete} />
      ) : (
        <p>Görev bulunamadı.</p>
      )}
    </div>
  );
}