import { useState, useMemo } from "react";

export const useSearch = (data: any[], key: string) => {
  const [query, setQuery] = useState("");

  const filteredData = useMemo(() => {
    return data.filter((item) =>
      item[key].toLowerCase().includes(query.toLowerCase())
    );
  }, [query, data, key]);

  return {
    query,
    setQuery,
    filteredData,
  };
};
