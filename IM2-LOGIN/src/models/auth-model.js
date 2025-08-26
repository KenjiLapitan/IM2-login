const database = require("../config/database.js");
const UUID = require("../utilities/UUID.js");

const createTableUsers = async () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS users(
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL
    )
    `;

  await database.query(sql);
};

const findUserByEmail = async (email) => {
  const normalized = email.trim().toLowerCase();
  const user = await database.query("SELECT * FROM users WHERE email = ?", [
    normalized,
  ]);

  return user[0];
};

const createUser = async (name, email, password) => {
  const id = UUID();

  const user = await database.query(
    "INSERT INTO users(id, name, email, password) VALUES (?, ?, ?, ?)",
    [id, name, email, password]
  );

  return user;
};

module.exports = { createTableUsers, findUserByEmail, createUser };
