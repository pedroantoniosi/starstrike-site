import { useState, useEffect } from "react";

interface Pokemon {
  name: string;
  url: string;
}

export default function About() {
  const [data, setData] = useState<Pokemon[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=151",
      );
      const json = await response.json();

      setData(json.results); // <-- CORREÇÃO AQUI
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-red-500">API Data</h1>
      <ul>
        {data.map((item) => (
          <li key={item.name} className="text-white">
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
