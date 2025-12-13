import TextInput from "../atoms/TextInput";
import Button from "../atoms/Button";
import { useRef } from "react";

export default function RefExample() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <div className="w-80">
      <h2 className="text-xl font-bold mb-3">useRef Örneği</h2>

      <TextInput placeholder="Buraya yaz..." inputRef={inputRef} />
      <Button onClick={focusInput}>Input'u Fokusla</Button>
    </div>
  );
}
