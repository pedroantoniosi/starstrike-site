import { useState, useEffect } from "react";

export default function About() {
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon");
      const data = await response.json();
      setData(data);
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="text-red-500">API Data</h1>
      <ul>
        {data.map((item) => (
          <li key={item.id} className="text-white">
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
