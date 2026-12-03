import mongoose from "mongoose";

export async function getAllMonsters() {

  const db = mongoose.connection.db;

  return await db
    .collection("nombres")
    .find({})
    .toArray();

}

export async function getMonsterById(id) {

  const db = mongoose.connection.db;

  return await db
    .collection("nombres")
    .findOne({
      id: Number(id),
    });

}

export async function getMonsterByName(name) {

  const db = mongoose.connection.db;

  return await db
    .collection("nombres")
    .findOne({
      name: {
        $regex: `^${name}$`,
        $options: "i"
      }
    });

}

export async function searchMonstersByName(name) {
  const db = mongoose.connection.db;

  return await db
    .collection("nombres")
    .find({
      name: {
        $regex: name,
        $options: "i"
      }
    })
    .toArray();
}

export async function getMonstersPage(page, limit) {
  const db = mongoose.connection.db;

  return await db
    .collection("nombres")
    .find({})
    .skip((page - 1) * limit)
    .limit(limit)
    .toArray();
}