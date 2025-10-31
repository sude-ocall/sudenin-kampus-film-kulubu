export default function WatchlistPanel({ watchlist, dispatch }) {
  return (
    <div className="panel">
      <h2>Gösterime Girecekler</h2>
      {(!watchlist || watchlist.length === 0) && <p>Henüz listeye eklenmiş dizi yok.</p>}
      <ul>
        {watchlist?.map((s) => (
          <li key={s.id} style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span>{s.name}</span>
            <button onClick={() => dispatch({ type: "REMOVE_WATCHLIST", payload: s.id })}>
              Kaldır
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}