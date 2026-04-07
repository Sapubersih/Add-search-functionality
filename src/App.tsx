import { items } from "./data/mockItems";
import { useSearch } from "./hooks/useSearch";
import SearchBar from "./components/SearchBar";
import ItemList from "./components/ItemList";

function App() {
  const { query, setQuery, filteredData } = useSearch(items, "name");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Search Feature Demo</h1>

      <SearchBar query={query} setQuery={setQuery} />
      <ItemList items={filteredData} />
    </div>
  );
}

export default App;
