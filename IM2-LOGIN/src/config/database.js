const serverlessMysql = require("serverless-mysql");

const db = serverlessMysql({
  config: {
    host: "localhost",
    database: "auth",
    user: "root",
    password: "",
    port: 4000,
  },
});

module.exports = db;
