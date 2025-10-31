export const initialState = {
  shows: [],
  loading: false,
  error: null,
  watchlist: [],
  page: 1,
  query: "breaking bad"
};

export function tvReducer(state, action) {
  switch (action.type) {
    case "FETCH_INIT":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, shows: action.payload };
    case "FETCH_FAILURE":
      return { ...state, loading: false, error: action.payload };
    case "SET_QUERY":
      return { ...state, query: action.payload };
    case "ADD_WATCHLIST":
      return { ...state, watchlist: [...state.watchlist, action.payload] };
    case "REMOVE_WATCHLIST":
      return { ...state, watchlist: state.watchlist.filter((s) => s.id !== action.payload) };
    case "SET_PAGE":
      return { ...state, page: action.payload };
    default:
      return state;
  }
}