import TodoInput from "../molecules/TodoInput";
import TodoItem from "../molecules/TodoItem";
import { useReducer, useMemo, useCallback, useState } from "react";

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, { id: Date.now(), text: action.text }];
    case "REMOVE":
      return state.filter((t) => t.id !== action.id);
    default:
      return state;
  }
};

export default function ReducerTodoApp() {
  const [todos, dispatch] = useReducer(reducer, []);
  const [search, setSearch] = useState("");

  const handleAdd = useCallback((text) => {
    dispatch({ type: "ADD", text });
  }, []);

  const handleRemove = useCallback((id) => {
    dispatch({ type: "REMOVE", id });
  }, []);

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) =>
      todo.text.toLowerCase().includes(search.toLowerCase())
    );
  }, [todos, search]);

  return (
    <div className="w-96">
      <h2 className="text-xl font-bold mb-3">
        Reducer + Memo + Callback Todo App
      </h2>

      <TodoInput onAdd={handleAdd} />

      <input
        className="border px-2 py-1 rounded w-full mt-3"
        placeholder="Ara..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul className="mt-3">
        {filteredTodos.map((item) => (
          <TodoItem key={item.id} item={item} onRemove={handleRemove} />
        ))}
      </ul>
    </div>
  );
}
