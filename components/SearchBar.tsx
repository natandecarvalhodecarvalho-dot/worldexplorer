import { FormEvent, useState } from "react";

type SearchBarProps = {
  onSearch: (name: string) => void;
};

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = query.trim();
    if (!trimmed) {
      return;
    }

    onSearch(trimmed);
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Digite o nome do país"
        style={{ flex: 1, padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
      />
      <button
        type="submit"
        style={{
          padding: "10px 16px",
          borderRadius: 6,
          border: "none",
          backgroundColor: "#111",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        Buscar
      </button>
    </form>
  );
}
