import TVCard from "./TVCard.jsx";

export default function TVList({ shows, dispatch }) {
  if (!shows || shows.length === 0) {
    return <p>Hiç sonuç bulunamadı.</p>;
  }
  return (
    <div className="tv-list">
      {shows.map((item, idx) => (
        <TVCard key={item?.show?.id ?? idx} show={item} dispatch={dispatch} />
      ))}
    </div>
  );
}