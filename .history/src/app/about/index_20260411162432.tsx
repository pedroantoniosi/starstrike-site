import { useState, useEffect } from "react";

interface Post {
  id: number;
  name: string;
}

export default function Index() {
  const [data, setData] = useState<Post[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon");
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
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
