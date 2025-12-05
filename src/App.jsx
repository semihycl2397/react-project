import React, { useState, useEffect } from "react";
import LoadingText from "./components/atoms/LoadingText";
import ErrorText from "./components/atoms/ErrorText";
import SearchInput from "./components/molecules/SearchInput";
import PaginationButtons from "./components/molecules/PaginationButtons";
import FilteredTodoList from "./components/organisms/FilteredTodoList";

export default function App() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = () => {
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/todos?_limit=5&_page=${page}`)
      .then((res) => {
        if (!res.ok) throw new Error("Veri alınamadı");
        return res.json();
      })
      .then((json) => {
        setData(json);
        setFiltered(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, [page]);

  useEffect(() => {
    const f = data.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(f);
  }, [search, data]);

  if (loading) return <LoadingText />;
  if (error) return <ErrorText message={error} />;

  return (
    <div style={{ width: 400, margin: "40px auto" }}>
      <h2>Todo Search + Pagination</h2>

      <SearchInput value={search} onChange={setSearch} />

      <FilteredTodoList items={filtered} />

      <PaginationButtons
        page={page}
        onPrev={() => setPage((p) => p - 1)}
        onNext={() => setPage((p) => p + 1)}
      />
    </div>
  );
}
