import Link from "next/link";

export default function CountryCard({ country }: any) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 20, marginTop: 20 }}>
      <h2>{country.name.official}</h2>

      <p>🌍 Região: {country.region}</p>
      <p>🏙 Capital: {country.capital}</p>
      <p>👥 População: {country.population}</p>

      <p style={{ fontSize: 30 }}>{country.flag}</p>

      <img src={country.flags.svg} width={150} />

      <br /><br />

      {/* 🔥 BOTÃO DE DETALHES */}
      <Link href={`/pais/${country.name.common}`}>
        <button style={{ padding: 10, cursor: "pointer" }}>
          Ver detalhes →
        </button>
      </Link>
    </div>
  );
}