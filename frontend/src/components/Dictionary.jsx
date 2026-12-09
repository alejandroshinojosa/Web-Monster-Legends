// Diccionario unificado de Monster Legends en español (basado en dictionary_with_skills.json)

export const ML_DICTIONARY = {
  rarities: {
    5: { id: 5, name: "Legendario" },
    6: { id: 6, name: "Mítico" },
    7: { id: 7, name: "Ancestral" },
  },

  elements: {
    d: { id: "d", name: "Oscuridad", icon: "assets/elements/dark.png" },
    e: { id: "e", name: "Tierra", icon: "assets/elements/earth.png" },
    f: { id: "f", name: "Fuego", icon: "assets/elements/fire.png" },
    l: { id: "l", name: "Luz", icon: "assets/elements/light.png" },
    m: { id: "m", name: "Magia", icon: "assets/elements/magic.png" },
    n: { id: "n", name: "Naturaleza", icon: "assets/elements/nature.png" },
    ph: { id: "ph", name: "Físico", icon: "assets/elements/physical.png" },
    s: { id: "s", name: "Especial", icon: "assets/elements/special.png" },
    t: { id: "t", name: "Trueno", icon: "assets/elements/thunder.png" },
    w: { id: "w", name: "Agua", icon: "assets/elements/water.png" },
    me: { id: "me", name: "Metal", icon: "assets/elements/metal.png" },
  },

  traits: {
    2003: { name: "Inmunidad al Aturdimiento leve (Daze)", category: "Inmunidad", icon: "assets/traits/trait-immunity_daze_trait.png" },
    2004: { name: "Inmunidad al Noqueo (Stun)", category: "Inmunidad", icon: "assets/traits/trait-immunity_stun_trait.png" },
    2005: { name: "Inmunidad a la Ceguera", category: "Inmunidad", icon: "assets/traits/trait-immunity_blind_trait.png" },
    2006: { name: "Endurecido (Hardened)", description: "20% de probabilidad de bloquear efectos de estado negativos.", category: "Resistencia", icon: "assets/traits/trait-hardened_trait.png" },
    2012: { name: "Duro (Tough)", description: "35% de probabilidad de bloquear efectos de estado negativos.", category: "Resistencia", icon: "assets/traits/trait-tough_trait.png" },
    2013: { name: "Inmunidad a la Posesión", category: "Inmunidad", icon: "assets/traits/trait-immunity_possession_trait.png" },
    2019: { name: "Baluarte (Bulwark)", description: "50% de probabilidad de bloquear efectos de estado negativos.", category: "Resistencia", icon: "assets/traits/trait-bulwark_trait.png" },
    2031: { name: "Celestial", description: "Inmune a Noqueo y Sangrado.", category: "Inmunidad", icon: "assets/traits/trait-celestial_tmp_trait.png" },
    2032: { name: "Sepulturero (Gravedigger)", description: "Inmune a Pesadillas, Posesión y Muerte.", category: "Inmunidad", icon: "assets/traits/trait-gravedigger_trait.png" },
    2045: { name: "Demonio", description: "20% de probabilidad de bloquear estados negativos. Inmune a Fuego y Pesadillas.", category: "Especial", icon: "assets/traits/trait-demon_tmp_trait.png" },
    2050: { name: "Anticipación", description: "Gana un turno extra si un enemigo obtiene un turno extra.", category: "Control de turnos", icon: "assets/traits/trait-anticipation_tmp_trait.png" },
    2055: { name: "Inmunidad a la Posesión (Área)", category: "Inmunidad", icon: "assets/traits/trait-immunity_possession_trait.png" },
    2093: { name: "Ejecutor de estado: Anticipación", category: "Ejecutor de estado", icon: "assets/traits/trait-anticipation_sc_trait.png" },
    2099: { name: "Evasión de Área (Dodge Area)", description: "Esquiva todos los ataques grupales.", category: "Defensa", icon: "assets/traits/trait-area_dodge_trait.png" },
    2101: { name: "Ejecutor de estado: Ignición (Área)", category: "Ejecutor de estado", icon: "assets/traits/trait-torture_ignite_sc_trait.png" },
    2103: { name: "Ejecutor de estado: Evasión de Área", category: "Ejecutor de estado", icon: "assets/traits/trait-area_dodge_sc_trait.png" },
    2128: { name: "Visión Verdadera (True Vision)", description: "Duplica la precisión de todas sus habilidades.", category: "Mejora", icon: "assets/traits/trait-true_vision_trait.png" },
    2152: { name: "Ejecutor de estado: Evasión", category: "Ejecutor de estado", icon: "assets/traits/trait-evasion_sc_trait.png" },
    2154: { name: "Ejecutor de estado: Pesadillas (Área)", category: "Ejecutor de estado", icon: "assets/traits/trait-torture_nightmares_sc_trait.png" },
    2171: { name: "Ejecutor de estado: Perforación (Pierce)", category: "Ejecutor de estado", icon: "assets/traits/trait-pierce_sc_trait.png" },
    2184: { name: "Ejecutor de estado: Protección de Recargas", category: "Ejecutor de estado", icon: "assets/traits/trait-immunity_cooldowns_sc_trait.png" },
    2197: { name: "Ejecutor de estado: Efecto Negativo Aleatorio (Área)", category: "Ejecutor de estado", icon: "assets/traits/trait-negative_random_sc_trait.png" },
    2204: { name: "Inmunidad a la Muerte Instantánea (Área)", category: "Inmunidad", icon: "assets/traits/trait-immunity_instant_death_trait.png" },
    2206: { name: "Ejecutor de estado: Ceguera Menor (Área)", category: "Ejecutor de estado", icon: "assets/traits/trait-blind_minor_sc_trait.png" },
    2218: { name: "Inmunidad a las Torturas", category: "Inmunidad", icon: "assets/traits/trait-immunity_torture_trait.png" },
    2267: { name: "Ejecutor de estado: Regeneración de Vida", category: "Ejecutor de estado", icon: "assets/traits/trait-regeneration_sc_trait.png" },
    2291: { name: "Ejecutor de estado: Regeneración de Vida (Área)", category: "Ejecutor de estado", icon: "assets/traits/trait-regeneration_sc_trait.png" },
    2361: { name: "Ejecutor de estado: Tortura Aleatoria (Área)", category: "Ejecutor de estado", icon: "assets/traits/trait-torture_random_sc_trait.png" },
    2538: { name: "Súper Demonio", description: "50% de bloqueo de estados negativos e inmunidad a torturas de fuego/oscuridad.", category: "Especial", icon: "assets/traits/trait-super_demon_trait.png" },
  },

  // Diccionario por clave interna (key) para traducir estados y mecánicas de efectos/habilidades
  statusByKey: {
    // Control
    statusEffect_Stun: { name: "Noqueo", category: "Control" },
    statusEffect_MegaStun: { name: "Meganoqueo", category: "Control" },
    statusEffect_Possesed: { name: "Posesión", category: "Control" },
    statusEffect_MegaPossession: { name: "Megaposesión", category: "Control" },
    statusEffect_Corrupted: { name: "Corrupción", category: "Control" },
    statusEffect_MegaCorrupted: { name: "Megacorrupción", category: "Control" },
    statusEffect_Hacked: { name: "Hackeo", category: "Control" },
    statusEffect_Rebooted: { name: "Reinicio", category: "Control" },
    statusEffect_Subscribed: { name: "Suscrito", category: "Control" },

    // Torturas
    statusEffect_Burning1: { name: "Quemadura", category: "Tortura" },
    statusEffect_Ignite: { name: "Ignición", category: "Tortura" },
    statusEffect_Poison1: { name: "Veneno", category: "Tortura" },
    statusEffect_Nightmares1: { name: "Pesadillas", category: "Tortura" },
    statusEffect_Bleeding: { name: "Sangrado", category: "Tortura" },
    statusEffect_Quicksands: { name: "Arenas Movedizas", category: "Tortura" },
    statusEffect_Sunburn: { name: "Insolación", category: "Tortura" },
    statusEffect_Shock: { name: "Descarga", category: "Tortura" },
    statusEffect_Drowned: { name: "Ahogamiento", category: "Tortura" },
    statusEffect_nanovirus: { name: "Nanovirus", category: "Tortura" },
    statusEffect_MinorCurse: { name: "Maldición Menor", category: "Tortura" },
    statusEffect_Bane: { name: "Perdición (Bane)", category: "Tortura" },
    statusEffect_Sandstorm: { name: "Tormenta de Arena", category: "Tortura" },
    statusEffect_Electrified: { name: "Electrificado", category: "Tortura" },
    statusEffect_Toxins: { name: "Toxinas", category: "Tortura" },
    statusEffect_Repetance: { name: "Arrepentimiento", category: "Tortura" },
    statusEffect_Hellfire: { name: "Fuego Infernal", category: "Tortura" },
    statusEffect_Boiling: { name: "Ebullición", category: "Tortura" },
    statusEffect_Frosted: { name: "Congelación", category: "Tortura" },

    // Desventajas (Debuffs)
    statusEffect_Blind: { name: "Ceguera", category: "Desventaja" },
    statusEffect_EnergyLeak: { name: "Fuga de Energía", category: "Desventaja" },
    statusEffect_TraitDenier: { name: "Desactivación de Rasgo", category: "Desventaja" },
    oldSkill_CursedCountdown: { name: "Cuenta Atrás Mortal", category: "Desventaja" },

    // Mejoras (Buffs)
    statusEffect_Doubledamage: { name: "Daño Doble", category: "Mejora" },
    oldSkill_Damageboost: { name: "Aumento de Daño", category: "Mejora" },
    statusEffect_Regeneration: { name: "Regeneración de Vida", category: "Mejora" },
    statusEffect_Precision: { name: "Precisión", category: "Mejora" },
    statusEffect_Evasion: { name: "Evasión", category: "Mejora" },
    statusEffect_Pierce: { name: "Perforación (Pierce)", category: "Mejora" },
    statusEffect_Reanimated50: { name: "Reanimación (50% Vida)", category: "Mejora" },
    statusEffect_Reanimated100: { name: "Reanimación (100% Vida)", category: "Mejora" },
    statusEffect_RemoveProtectNeg: { name: "Elimina Protección de Efectos Negativos", category: "Utilidad" },
  },

  // Efectos directos por ID (incluyendo acciones sin key o colecciones no resueltas en el catálogo base)
  specialEffectIds: {
    // Limpiezas, purgas, vida, energía, turnos extra, resurrección, recargas y torturas aleatorias ya catalogadas
    20104: "Elimina efectos de estado negativos",
    20105: "Elimina torturas y estados específicos",
    20196: "Elimina protección de efectos positivos",
    20197: "Elimina efectos de estado positivos",
    20278: "Elimina protección de efectos negativos",
    20286: "Elimina torturas y estados negativos",
    90169: "Reduce un 50% de la vida máxima",
    90447: "Elimina un 30% de energía",
    90517: "Elimina un 100% de energía",
    90522: "Elimina todos los efectos positivos (Individual)",
    90524: "Elimina todos los efectos positivos (Área)",
    90532: "Elimina todos los efectos negativos (Individual)",
    90535: "Otorga 1 turno extra al lanzador",
    90537: "Otorga 1 turno extra al objetivo",
    90547: "Resucita con un 50% de vida",
    91207: "Activa todas las recargas (Individual)",
    91209: "Activa todas las recargas (Área)",
    91212: "Reinicia todas las recargas",
    91327: "Aplica 1 tortura aleatoria (Individual)",
    91329: "Aplica 1 tortura aleatoria (Área)",
    91552: "Resucita con 1 punto de vida",

    // Daños base normales (tipo "normal" con skillPower) referenciados en habilidades
    90012: "Daño físico/elemental (15 de poder)",
    90017: "Daño físico/elemental (20 de poder)",
    90019: "Daño físico/elemental (18 de poder)",
    90022: "Daño físico/elemental (25 de poder)",
    90027: "Daño físico/elemental (30 de poder)",
    90032: "Daño físico/elemental (35 de poder)",
    90037: "Daño físico/elemental (40 de poder)",
    90042: "Daño físico/elemental (45 de poder)",
    90047: "Daño físico/elemental (50 de poder)",
    90057: "Daño físico/elemental (60 de poder)",
    90062: "Daño físico/elemental (65 de poder)",
    90067: "Daño físico/elemental (70 de poder)",

    // Colecciones envoltorio referenciadas en habilidades sin catálogo completo en `effects`
    90167: "Curación / Restauración de Vida (Colección)",
    90267: "Mejora / Estado de Aliado (Colección)",
    90317: "Mejora de Estadística / Utilidad (Colección)",
    90367: "Mejora de Estadística / Daño o Precisión (Colección)",
    90417: "Mejora de Estadística / Utilidad (Colección)",
    90557: "Daño Doble (1 turno)",
    90582: "Aumento de Daño (3 turnos)",
    90602: "Regeneración de Vida (3 turnos)",
    90603: "Regeneración de Vida (Área)",
    90612: "Precisión (2 turnos)",
    90622: "Posesión (1 turno)",
    90632: "Meganoqueo (2 turnos)",
    90637: "Meganoqueo (Colección)",
    90647: "Ceguera (2 turnos)",
    90672: "Quemadura (4 turnos)",
    90677: "Veneno / Tortura de Naturaleza (Colección)",
    90682: "Pesadillas (4 turnos)",
    90687: "Sangrado (3 turnos)",
    90689: "Sangrado (3 turnos) (Área)",
    90784: "Desventaja / Control de Oscuridad (Colección)",
    90957: "Cuenta Atrás Mortal (3 turnos)",
    90958: "Cuenta Atrás Mortal (3 turnos) (Área / Aliados)",
    90959: "Cuenta Atrás Mortal (3 turnos) (Área)",
    90972: "Evasión (1 turno)",
    90982: "Mejora / Utilidad (Colección)",
    90987: "Fuga de Energía (3 turnos)",
    91247: "Ignición (2 turnos)",
    91272: "Desactivación de Rasgo (3 turnos)",
    91567: "Control / Desventaja de Trueno (Colección)",
    91637: "Protección / Mejora Defensiva (Colección)",
    91672: "Mejora / Protección (Colección)",
    91675: "Limpia efectos negativos y aplica mejoras al lanzador",
    91767: "Veneno / Tortura de Naturaleza (Colección)",
    91793: "Mejora / Utilidad de Trueno (Colección)",
    91820: "Evasión de Área / Control (Colección)",
    91852: "Maldición Menor (1 turno)",
    91854: "Maldición Menor (1 turno) (Área)",
    91867: "Mejora / Utilidad (Colección)",
    91892: "Protección / Mejora Defensiva (Colección)",
    91940: "Perforación (Pierce) (3 turnos)",
    91997: "Corrupción (1 turno)",
    91999: "Corrupción (1 turno) (Área)",
    92012: "Megacorrupción (2 turnos)",
    92282: "Arrepentimiento (3 turnos)",
    92292: "Tortura / Desventaja de Oscuridad (Colección)",
  },
};

/**
 * Resuelve cualquier efecto del API (from data.effects o skill.effects) a una descripción legible en español.
 */
export function describeEffect(effectId, effectsCatalog) {
  const idStr = String(effectId);

  if (ML_DICTIONARY.specialEffectIds[effectId] || ML_DICTIONARY.specialEffectIds[idStr]) {
    return ML_DICTIONARY.specialEffectIds[effectId] || ML_DICTIONARY.specialEffectIds[idStr];
  }

  const eff = effectsCatalog?.[idStr];
  if (!eff) return `Efecto #${effectId}`;

  // Daño base normal
  if (eff.type === "normal" && eff.skillPower > 0) {
    return `Daño físico/elemental (${eff.skillPower} de poder)`;
  }

  // Modificador de porcentaje de vida máxima o actual
  if (eff.type === "stat_life_from_max_hp" && eff.params?.percentage != null) {
    const pct = eff.params.percentage;
    const scope = eff.areaAttack ? " (Área)" : "";
    return pct < 0
      ? `Reduce un ${Math.abs(pct)}% de la vida${scope}`
      : `Cura un ${pct}% de la vida máxima${scope}`;
  }

  // Modificador de energía / estamina
  if (eff.type === "stat_max_stamina" && eff.params?.percentage != null) {
    const pct = eff.params.percentage;
    const scope = eff.areaAttack ? " (Área)" : "";
    return pct < 0
      ? `Elimina un ${Math.abs(pct)}% de energía${scope}`
      : `Restaura un ${pct}% de energía${scope}`;
  }

  // Resurrección
  if (eff.type === "resurrect") {
    if (eff.params?.value != null) {
      return `Resucita con un ${eff.params.value}% de vida`;
    }
    if (eff.params?.life != null) {
      return `Resucita con ${eff.params.life} punto${eff.params.life === 1 ? "" : "s"} de vida`;
    }
    return "Resucita al objetivo";
  }

  // Turnos extra
  if (eff.type === "turn_stealer") {
    const turns = eff.params?.value || 1;
    const targetLabel = eff.target === -1 ? "al lanzador" : "al objetivo";
    return `Otorga ${turns} turno${turns === 1 ? "" : "s"} extra ${targetLabel}`;
  }

  // Modificador de recargas (cooldowns)
  if (eff.type === "cooldown_modifier") {
    const scope = eff.areaAttack ? " (Área)" : " (Individual)";
    return eff.params?.modeRecover
      ? `Reinicia todas las recargas${scope}`
      : `Activa todas las recargas${scope}`;
  }

  // Lista aleatoria (randomList)
  if (Array.isArray(eff.params?.randomList) && eff.params.randomList.length > 0) {
    const scope = eff.areaAttack ? " (Área)" : " (Individual)";
    return `Aplica 1 estado/tortura aleatorio${scope}`;
  }

  // Si es una colección que envuelve un estado (ej. 90672 -> 25025)
  const nestedId = eff.params?.list?.[0]?.id;
  if (nestedId) {
    if (ML_DICTIONARY.specialEffectIds[nestedId]) {
      return ML_DICTIONARY.specialEffectIds[nestedId];
    }
    const nestedEff = effectsCatalog?.[String(nestedId)];
    if (nestedEff?.key && ML_DICTIONARY.statusByKey[nestedEff.key]) {
      const status = ML_DICTIONARY.statusByKey[nestedEff.key];
      const turns = nestedEff.rounds || eff.rounds;
      const scope = eff.areaAttack ? " (Área)" : "";
      return `${status.name}${turns ? ` (${turns} turnos)` : ""}${scope}`;
    }
  }

  // Estado directo con key
  if (eff.key && ML_DICTIONARY.statusByKey[eff.key]) {
    const status = ML_DICTIONARY.statusByKey[eff.key];
    const turns = eff.rounds;
    const scope = eff.areaAttack ? " (Área)" : "";
    return `${status.name}${turns ? ` (${turns} turnos)` : ""}${scope}`;
  }

  return eff.key || `Efecto #${effectId}`;
}

/**
 * Genera el resumen completo de una habilidad del JSON en español.
 */
export function describeSkill(skillObj, effectsCatalog) {
  const def = skillObj.definition || skillObj;
  const element = ML_DICTIONARY.elements[def.element]?.name || def.element || "Desconocido";
  const targetScope = def.areaAttack
    ? "Todos los enemigos"
    : def.target === -1
      ? "Aliado / Uno mismo"
      : "Un enemigo";

  const effectDescriptions = (skillObj.effectIds || [])
    .map((id) => describeEffect(id, effectsCatalog))
    .filter(Boolean);

  return {
    id: skillObj.id,
    name: skillObj.displayName || def.key,
    element,
    power: def.power ?? def.skillPower ?? 0,
    staminaCost: def.staminaCost ?? 0,
    accuracy: def.accuracy ?? 100,
    cooldown: def.cooldown ?? 0,
    target: targetScope,
    effects: effectDescriptions,
  };
}

export function buildEffectsCatalog(monster) {
  const catalog = {};

  monster.skills?.items?.forEach((skill) => {
    skill.effects?.forEach((effect) => {
      if (effect.definition) {
        catalog[String(effect.id)] = effect.definition;
      }

      // Incluye definiciones anidadas o resueltas desde catálogos adicionales si vienen en el JSON
      effect.baseStatusDefinitions?.forEach((baseDef) => {
        if (baseDef.definition) {
          catalog[String(baseDef.id)] = baseDef.definition;
        }
      });

      effect.resolvedFromAdditionalCatalogs?.forEach((extraDef) => {
        if (extraDef.definition) {
          catalog[String(extraDef.id)] = extraDef.definition;
        }
      });
    });
  });

  return catalog;
}