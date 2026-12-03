import { useState } from "react";
import MonsterCard from "../components/MonsterCard";

export default function Home() {
  const [search, setSearch] = useState("");
  const [monsters, setMonsters] = useState([]);

 const handleSearch = async () => {
  const response = await fetch(
    `http://localhost:3001/api/monsters/searchall/${search}`
  );

  const data = await response.json();

  console.log(data);

  setMonsters(data);
};
 return (
  <div>
    <h1>MonsterDex</h1>

    <p>Conectado a MongoDB</p>

    <input
      type="text"
      placeholder="Buscar monstruo..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <button onClick={handleSearch}>
      Buscar
    </button>

    {monsters.map((monster) => (
  <MonsterCard
    key={monster.id}
    monster={monster}
  />
))}
  </div>
);
}