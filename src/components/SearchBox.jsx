export default function SearchBox({ query, setQuery, dispatch }) {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="Dizi ara... (ör. friends)"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          dispatch({ type: "SET_QUERY", payload: e.target.value });
        }}
      />
    </div>
  );
}