import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import {
  getAllMonsters,
  getMonsterById,
  getMonsterByName,
  searchMonstersByName
} from "./services/monsterService.js";

const app = express();
app.use(cors());

await mongoose.connect(
  "mongodb://127.0.0.1:27017/monstruos"
);

console.log("Mongo conectado");
console.log("DB:", mongoose.connection.db.databaseName);

app.get("/", (req, res) => {
  res.send("API funcionando");
});

app.get("/api/monsters", async (req, res) => {
  try {
    const monsters = await getAllMonsters();
    res.json(monsters);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/monsters/search/:name", async (req, res) => {

  try {

    const monster = await getMonsterByName(
      req.params.name
    );

    if (!monster) {
      return res.status(404).json({
        error: "Monster no encontrado"
      });
    }

    res.json(monster);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }

});


app.get("/api/monsters/name/:name", async (req, res) => {
  try {
    const monster = await getMonsterByName(req.params.name);

    if (!monster) {
      return res.status(404).json({
        error: "Monster no encontrado",
      });
    }

    res.json(monster);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: error.message,
    });
  }
});

app.get("/api/monsters/:id", async (req, res) => {
  try {
    const monster = await getMonsterById(req.params.id);

    if (!monster) {
      return res.status(404).json({ error: "Monster no encontrado" });
    }

    res.json(monster);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/monsters/searchall/:name", async (req, res) => {
  try {
    const monsters = await searchMonstersByName(
      req.params.name
    );

    res.json(monsters);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
});

app.listen(3001, () => {
  console.log("API iniciada en http://localhost:3001");
});