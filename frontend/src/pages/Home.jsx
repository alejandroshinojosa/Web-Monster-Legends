import { useState } from "react";
import MonsterCard from "../components/MonsterCard";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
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
  <div
    key={monster.id}
    onClick={() =>
      navigate(
        `/monster/${encodeURIComponent(monster.name)}`
      )
    }
  >
    <MonsterCard monster={monster} />
  </div>
))}
</div>
);
}