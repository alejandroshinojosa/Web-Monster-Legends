import darkVoltaik from "../assets/profile/Dark Voltaik.png";
import lordHayman from "../assets/profile/Lord Hayman.png";
import lordInheritor from "../assets/profile/Lord Inheritor.png";
import lordNebotus from "../assets/profile/Lord Nebotus.png";
import nebotusEvilLord from "../assets/profile/Nebotus Evil Lord.png";
import ophiuchus from "../assets/profile/Ophiuchus the Zodiac.png";
import uriel from "../assets/profile/Uriel the Divine.png";

const monsterImages = {
  "Dark Voltaik": darkVoltaik,
  "Lord Hayman": lordHayman,
  "Lord Inheritor": lordInheritor,
  "Lord Nebotus": lordNebotus,
  "Nebotus Evil Lord": nebotusEvilLord,
  "Ophiuchus the Zodiac": ophiuchus,
  "Uriel the Divine": uriel,
};


export default function MonsterCard({ monster }) {
  return (
    <div
      style={{
        border: "1px solid white",
        padding: "10px",
        marginTop: "20px",
        cursor: "pointer",
        width: "220px",
      }}
    >
    <img
        src={monsterImages[monster.name]}
        alt={monster.name}
        width="200"
    />

      <h2>{monster.name}</h2>
    </div>
  );
}