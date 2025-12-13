import { useMemo, useState } from "react";

export default function MemoFilterExample() {
  const [search, setSearch] = useState("");
  const users = ["Ali", "Ayşe", "Mehmet", "Melike", "Zeynep"];

  const filtered = useMemo(() => {
    console.log("Filtreleme çalıştı!");
    return users.filter((u) =>
      u.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="w-80">
      <h2 className="text-xl font-bold mb-3">useMemo Filtreleme</h2>

      <input
        className="border rounded px-2 py-1 w-full"
        placeholder="Ara..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul className="mt-3">
        {filtered.map((u) => (
          <li key={u}>{u}</li>
        ))}
      </ul>
    </div>
  );
}
