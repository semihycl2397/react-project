import React, { useState } from "react";

export default function TodoInput({ onAdd}){
    const [text, setText] = useState("");

    const handleAdd = () => {
        if(!text) return;
        onAdd(text);
        setText("");
    };

    return (
        <div>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Görev Gir.."
            />
            <button onClick={handleAdd}>Ekle</button>
        </div>
    );
}
