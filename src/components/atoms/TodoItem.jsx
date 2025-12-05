
import React from "react";

export default function TodoItem({text, onDelete}){
    return (
        <li style={{ display:"flex", justifyContent: "space-between"}}>
            {text}
            <button onClick={onDelete}>Sil</button> 
        </li>
    );
}