export default function TVCard({ show, dispatch }) {
  const s = show.show || show; // API'den gelen formatı da destekle
  return (
    <div className="tv-card">
      <img
        src={s?.image?.medium || "https://via.placeholder.com/210x295?text=No+Image"}
        alt={s?.name || "No Title"}
      />
      <div className="content">
        <h3>{s?.name}</h3>
        <p>{s?.language}</p>
        <p>{Array.isArray(s?.genres) ? s.genres.join(", ") : ""}</p>
        <p>{s?.rating?.average ?? "N/A"}</p>
        <button onClick={() => dispatch({ type: "ADD_WATCHLIST", payload: { id: s?.id, name: s?.name } })}>
          + Listeye Ekle
        </button>
      </div>
    </div>
  );
}