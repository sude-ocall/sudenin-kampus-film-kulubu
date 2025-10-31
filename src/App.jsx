import axios from "axios";
import { tvReducer, initialState } from "./reducers/tvReducer.js";
import SearchBox from "./components/SearchBox.jsx";
import Filters from "./components/Filters.jsx";
import TVList from "./components/TVList.jsx";
import WatchlistPanel from "./components/WatchlistPanel.jsx";
import Pagination from "./components/Pagination.jsx";
import Footer from "./components/Footer.jsx";
import { useEffect, useReducer, useState } from "react";

export default function App() {
  const [state, dispatch] = useReducer(tvReducer, initialState);
  const [query, setQuery] = useState(initialState.query);

  useEffect(() => {
    const fetchData = async () => {
      dispatch({ type: "FETCH_INIT" });
      try {
        const res = await axios.get(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`);
        dispatch({ type: "FETCH_SUCCESS", payload: res.data });
      } catch (err) {
        dispatch({ type: "FETCH_FAILURE", payload: err.message });
      }
    };
    fetchData();
  }, [query]);

  const { loading, error, shows } = state;

  return (
    <div className="container">
      <h1>Sude'nin Kampüs Film Kulübü 🎬</h1>
      <SearchBox query={query} setQuery={setQuery} dispatch={dispatch} />
      <Filters dispatch={dispatch} />
      {loading && <p>Yükleniyor...</p>}
      {error && <p>Hata: {error}</p>}
      {!loading && !error && <TVList shows={shows} dispatch={dispatch} />}
      <WatchlistPanel watchlist={state.watchlist} dispatch={dispatch} />
      <Pagination state={state} dispatch={dispatch} />
      <Footer />
    </div>
  );
}