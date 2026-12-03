const express = require("express");

const {
  getAllMonsters,
  getMonsterById,
  getMonsterByName
} = require("../services/monsterService");

const router = express.Router();

router.get("/", (req, res) => {
  res.json(getAllMonsters());
});

router.get("/search/:name", async (req, res) => {
  const monster = await getMonsterByName(req.params.name);

  if (!monster) {
    return res.status(404).json({
      error: "Monster not found"
    });
  }

  res.json(monster);
});

router.get("/:id", (req, res) => {
  const monster = getMonsterById(req.params.id);

  if (!monster) {
    return res.status(404).json({
      error: "Monster not found"
    });
  }

  res.json(monster);
});

export async function getMonsterByName(name) {

  const db = mongoose.connection.db;

  return await db.collection("nombres").findOne({
    name: {
      $regex: `^${name}$`,
      $options: "i",
    },
  });

}



module.exports = router;