import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import MonsterSprite from "../components/MonsterSprite";

import {
  ML_DICTIONARY,
  buildEffectsCatalog,
  describeSkill,
} from "../components/Dictionary";

function formatKeyFallback(raw) {
  if (!raw || typeof raw !== "string") return null;
  return raw
    .replace(/^trait_/, "")
    .replace(/_nameKey$/, "")
    .replaceAll("_", " ")
    .trim();
}

function extractTraits(monster) {
  // Caso principal visto en MongoDB: monster.traits = [{ id, key, hiddenInBattle, traits: [ { rank, id, displayName, ... } ] }]
  const nestedRankTraits =
    Array.isArray(monster?.traits) && Array.isArray(monster.traits[0]?.traits)
      ? monster.traits[0].traits
      : null;

  const rawTraits =
    nestedRankTraits ||
    monster?.traits?.byRank ||
    monster?.traits?.items ||
    monster?.traits?.list ||
    monster?.traits?.ids ||
    (Array.isArray(monster?.traits) ? monster.traits : []);

  if (!Array.isArray(rawTraits)) return [];

  return rawTraits
    .map((entry, idx) => {
      if (entry == null) return null;

      if (typeof entry === "number" || typeof entry === "string") {
        const id = Number(entry) || entry;
        return {
          id,
          rank: null,
          displayName: null,
          key: null,
          type: null,
          params: null,
          icon: null,
          _key: `trait-${id}-${idx}`,
        };
      }

      const id = entry.id ?? entry.traitId ?? entry.effectId;
      return {
        id,
        rank: entry.rank ?? entry.star ?? null,
        displayName: entry.displayName || entry.name || null,
        key: entry.key || null,
        type: entry.type || null,
        params: entry.params || null,
        icon: entry.icon || null,
        _key: `${id ?? "trait"}-${entry.rank ?? idx}`,
      };
    })
    .filter((item) => item && item.id != null);
}

function formatSkillName(name) {
  if (!name) return "Habilidad sin nombre";
  if (name.startsWith("specialSkill_")) {
    return `Especial: ${name.replace(/^specialSkill_/, "").replaceAll("_", " ")}`;
  }
  return name;
}

function MonsterPage() {
  const { name } = useParams();

  const [monster, setMonster] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);

  useEffect(() => {
    async function loadMonster() {
      try {
        const res = await fetch(
          `http://localhost:3001/api/monsters/search/${encodeURIComponent(
            name
          )}`
        );

        const data = await res.json();

        console.log("MONSTRUO RECIBIDO:", data);
        console.log("ESTRUCTURA TRAITS:", data?.traits);

        setMonster(data);
        setSelectedSkill(null);
      } catch (err) {
        console.error(err);
      }
    }

    loadMonster();
  }, [name]);

  if (!monster) {
    return <p>Cargando...</p>;
  }

  const effectsCatalog = buildEffectsCatalog(monster);
  const traitsList = extractTraits(monster);

  const skills =
    monster.skills?.items?.map((skill) => {
      const described = describeSkill(skill, effectsCatalog);
      return {
        ...described,
        name: formatSkillName(described.name),
      };
    }) || [];

  return (
    <div className="monster-center">
      <h1>{monster.name}</h1>

      <p>
        Rareza:{" "}
        {ML_DICTIONARY.rarities?.[monster.rarity]?.name || monster.rarity}
      </p>

      <p>Origen: {monster.origin || "Desconocido"}</p>

      <p>
        Elemento:{" "}
        {ML_DICTIONARY.elements?.[monster.elements?.[0]?.id]?.name ||
          "Desconocido"}
      </p>

      <MonsterSprite monster={monster} />

      <div className="traits-container">
        <h3>Traits</h3>

        {traitsList.length > 0 ? (
          traitsList.map((trait) => {
            const translated =
              ML_DICTIONARY.traits?.[trait.id] ||
              ML_DICTIONARY.traits?.[String(trait.id)];

            const traitTitle =
              translated?.name ||
              trait.displayName ||
              formatKeyFallback(trait.key) ||
              `Trait ${trait.id}`;

            return (
              <div key={trait._key} className="trait-card">
                <h4>
                  {trait.rank != null ? `Rango ${trait.rank}: ` : ""}
                  {traitTitle}
                </h4>

                {translated?.description && <p>{translated.description}</p>}

                {translated?.category && (
                  <p>
                    <strong>{translated.category}</strong>
                  </p>
                )}
              </div>
            );
          })
        ) : (
          <p>Sin traits registrados en este monstruo.</p>
        )}
      </div>

      <div className="skills-container">
        <h3>Skills</h3>

        {skills.map((skill) => (
          <button key={skill.id} onClick={() => setSelectedSkill(skill)}>
            {skill.name}
          </button>
        ))}
      </div>

      {selectedSkill && (
        <div className="skill-detail">
          <h2>{selectedSkill.name}</h2>

          <p>
            <strong>Elemento:</strong> {selectedSkill.element}
          </p>

          <p>
            <strong>Potencia:</strong> {selectedSkill.power}
          </p>

          <p>
            <strong>Stamina:</strong> {selectedSkill.staminaCost}
          </p>

          <p>
            <strong>Cooldown:</strong> {selectedSkill.cooldown}
          </p>

          <p>
            <strong>Precisión:</strong> {selectedSkill.accuracy}
          </p>

          <p>
            <strong>Objetivo:</strong> {selectedSkill.target}
          </p>

          <h3>Efectos</h3>

          {selectedSkill.effects?.length > 0 ? (
            selectedSkill.effects.map((effect, index) => (
              <p key={index}>- {effect}</p>
            ))
          ) : (
            <p>Sin efectos registrados</p>
          )}
        </div>
      )}
    </div>
  );
}

export default MonsterPage;