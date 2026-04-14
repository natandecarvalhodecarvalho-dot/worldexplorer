"use client";

import { useState } from "react";
import SearchBar from "../../../components/SearchBar";
import CountryCard from "../../../components/CountryCard";

export default function Home() {
  const [country, setCountry] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function searchCountry(name: string) {
    try {
      setLoading(true);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/name/${name}`
      );

      const data = await res.json();
      setCountry(data[0]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: 30 }}>
      <h1>🌍 WorldExplorer</h1>

      <SearchBar onSearch={searchCountry} />

      {loading && <p>Carregando...</p>}

      {country && <CountryCard country={country} />}
    </main>
  );
}