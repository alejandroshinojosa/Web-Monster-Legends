import { useParams } from "react-router-dom";

function MonsterPage() {
  const { name } = useParams();

  return (
    <div>
      <h1>Página de:</h1>
      <p>{name}</p>
    </div>
  );
}

export default MonsterPage