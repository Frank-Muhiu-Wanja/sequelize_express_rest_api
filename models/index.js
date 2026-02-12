const dbConfig = require("../config/dbConfig");

// 1. Only pull the Class names here (Capital S and Capital D)
const { DataTypes, Sequelize } = require("sequelize");

// Sequelize Instance Initialization or the Database Connection Setup.
// 2. NOW create the instance (lowercase s)
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  operatorsAliases: false,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle,
  },
});

// Database Connection Test or Authentication Handshake.
// Connection Test
sequelize
  .authenticate()
  .then(() => {
    console.log("connected...");
  })
  .catch((err) => {
    console.log("Error" + err);
  });

const db = {};

db.Sequelize = Sequelize; // The Library (capital S)
db.sequelize = sequelize; // The Instance/Connection (lowercase s)

// define exactly what the data tables look like."
// sequelize is your active connection (the pipe). // DataTypes is the tool from the Sequelize library that lets you define things like STRING, INTEGER, or BOOLEAN.
// db.products: This saves the finished model into your "Master Object" (db).
db.products = require("./productModel.js")(sequelize, DataTypes);
db.reviews = require("./reviewModel.js")(sequelize, DataTypes);

// sync the database
// Table Creation
db.sequelize.sync({ force: false }).then(() => {
  console.log("yes re-sync done!");
}); // 'force: false' means it won't delete your data every time you restart

// Whenever another file asks for this folder (the models folder), give them the db object we just built."
module.exports = db;
