import React from "react";
import TodoItem from "../atoms/TodoItem";

export default function TodoList({ items, onDelete }) {
    return (
        <ul>
            {items.map((item) => (
                <TodoItem key={index} 
                text={todo} 
                onDelete={() => onDelete(index)} 
                />
            ))}
        </ul>
    );
}   