export default function ShowDetail({ show }) {
  if (!show) return null;
  const s = show.show || show;
  const summary = s?.summary ? s.summary.replace(/<[^>]+>/g, "") : "Özet yok.";
  return (
    <div className="panel">
      <h2>{s?.name}</h2>
      <p>{summary}</p>
    </div>
  );
}