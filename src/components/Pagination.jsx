export default function Pagination({ state, dispatch }) {
  const { page } = state;
  return (
    <div className="pagination">
      <button onClick={() => dispatch({ type: "SET_PAGE", payload: 1 })}>İlk</button>
      <button onClick={() => dispatch({ type: "SET_PAGE", payload: Math.max(1, page - 1) })}>Geri</button>
      <span>Sayfa {page}</span>
      <button onClick={() => dispatch({ type: "SET_PAGE", payload: page + 1 })}>İleri</button>
    </div>
  );
}