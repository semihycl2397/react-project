import React from "react";
import Button from "../atoms/Button";

function TodoItem({ item, onRemove }) {
  return (
    <li className="flex justify-between items-center border-b py-2">
      {item.text}
      <Button onClick={() => onRemove(item.id)}>Sil</Button>
    </li>
  );
}

export default React.memo(TodoItem);
