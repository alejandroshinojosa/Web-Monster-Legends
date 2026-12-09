import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import fs from "fs";

import {
  getAllMonsters,
  getMonsterById,
  getMonsterByName,
  searchMonstersByName,
} from "./services/monsterService.js";

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/monstruos";

app.use(
  cors({
    origin: process.env.FRONTEND_URL || true,
  })
);

// Servir sprites y JSON
app.use(
  "/monsters",
  express.static("./public/monsters")
);

if (!process.env.MONGODB_URI) {
  console.warn(
    "Aviso: MONGODB_URI no está definida en el entorno; usando conexión local por defecto."
  );
}

await mongoose.connect(MONGODB_URI);

console.log("Mongo conectado");
console.log(
  "DB:",
  mongoose.connection.db.databaseName
);

// Comprobación rápida
console.log(
  "URIEL:",
  fs.readdirSync(
    "./public/monsters/Uriel the Divine"
  )
);

app.get("/", (req, res) => {
  res.send("API funcionando");
});

app.get("/api/monsters", async (req, res) => {
  try {
    const monsters = await getAllMonsters();
    res.json(monsters);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: error.message,
    });
  }
});

app.get(
  "/api/monsters/search/:name",
  async (req, res) => {
    try {
      const monster =
        await getMonsterByName(
          req.params.name
        );

      if (!monster) {
        return res
          .status(404)
          .json({
            error:
              "Monster no encontrado",
          });
      }

      res.json(monster);
    } catch (error) {
      console.error(error);

      res.status(500).json({
        error: error.message,
      });
    }
  }
);

app.get(
  "/api/monsters/name/:name",
  async (req, res) => {
    try {
      const monster =
        await getMonsterByName(
          req.params.name
        );

      if (!monster) {
        return res
          .status(404)
          .json({
            error:
              "Monster no encontrado",
          });
      }

      res.json(monster);
    } catch (error) {
      console.error(error);

      res.status(500).json({
        error: error.message,
      });
    }
  }
);

app.get(
  "/api/monsters/dictionary",
  async (req, res) => {
    try {
      const dictionary =
        await mongoose.connection.db
          .collection("dictionary")
          .findOne({});

      res.json(dictionary);
    } catch (error) {
      console.error(error);

      res.status(500).json({
        error: error.message,
      });
    }
  }
);

app.get("/api/monsters/:id", async (req, res) => {
  try {
    const monster =
      await getMonsterById(
        req.params.id
      );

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

app.get(
  "/api/monsters/searchall/:name",
  async (req, res) => {
    try {
      const monsters =
        await searchMonstersByName(
          req.params.name
        );

      res.json(monsters);
    } catch (error) {
      console.error(error);

      res.status(500).json({
        error: error.message,
      });
    }
  }
);

app.listen(PORT, () => {
  console.log(
    `API iniciada en http://localhost:${PORT}`
  );
});