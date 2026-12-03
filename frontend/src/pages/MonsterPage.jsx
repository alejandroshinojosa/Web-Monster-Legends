import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function MonsterPage() {
  const { name } = useParams();

  const [monster, setMonster] = useState(null);

useEffect(() => {
  fetch(`http://localhost:3001/api/monsters/search/${encodeURIComponent(name)}`)
    .then((res) => res.json())
    .then((data) => {
      setMonster(data);
    })
    .catch((err) => console.error(err));
}, [name]);
if (!monster) {
  return <p>Cargando...</p>;
}
  return (
    <div>
      <h1>Página de:</h1>
      <p>{monster.name}</p>
      <p>Rareza: {monster.rarity}</p>
    </div>
  );
}

export default MonsterPage;