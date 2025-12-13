import TextInput from "../atoms/TextInput";
import Button from "../atoms/Button";
import { useRef, useState } from "react";

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  const handleAdd = () => {
    if (!text.trim()) return;
    onAdd(text);
    setText("");
    inputRef.current.focus();
  };

  return (
    <div className="flex gap-2 items-center">
      <TextInput
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Todo ekle..."
        inputRef={inputRef}
      />
      <Button onClick={handleAdd}>Ekle</Button>
    </div>
  );
}
