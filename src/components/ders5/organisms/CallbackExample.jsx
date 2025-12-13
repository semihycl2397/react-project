import { useCallback, useState } from "react";
import React from "react";

const ChildButton = React.memo(({ onClick }) => {
  console.log("Child render oldu!");
  return <button className="bg-purple-500 text-white px-3 py-1 rounded" onClick={onClick}>Child Button</button>;
});

export default function CallbackExample() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Child butona tıklandı");
  }, []);

  return (
    <div className="w-80">
      <h2 className="text-xl font-bold mb-3">useCallback + React.memo</h2>

      <p>Count: {count}</p>
      <button
        className="bg-green-500 text-white px-3 py-1 rounded"
        onClick={() => setCount(count + 1)}
      >
        Arttır
      </button>

      <div className="mt-3">
        <ChildButton onClick={handleClick} />
      </div>
    </div>
  );
}
