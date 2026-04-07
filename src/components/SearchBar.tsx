type Props = {
  query: string;
  setQuery: (value: string) => void;
};

const SearchBar = ({ query, setQuery }: Props) => {
  return (
    <input
      type="text"
      placeholder="Search..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      style={{
        padding: "10px",
        width: "100%",
        marginBottom: "20px",
        borderRadius: "6px",
        border: "1px solid #ccc",
      }}
    />
  );
};

export default SearchBar;
