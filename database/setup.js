const { Sequelize, DataTypes } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "music_library.db",
  logging: console.log
});

const Track = sequelize.define("Track", {
  trackId: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  songTitle: { type: DataTypes.STRING, allowNull: false },
  artistName: { type: DataTypes.STRING, allowNull: false },
  albumName: { type: DataTypes.STRING, allowNull: false },
  genre: { type: DataTypes.STRING, allowNull: false },
  duration: { type: DataTypes.INTEGER, allowNull: false },
  releaseYear: { type: DataTypes.INTEGER, allowNull: false },
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected.");
    await sequelize.sync({ force: false }); // create tables if they don't exist
    console.log("Tables synced.");
    // DO NOT CLOSE THE CONNECTION!
    // await sequelize.close(); <-- remove this
  } catch (err) {
    console.error("Unable to connect to the database:", err);
  }
})();

module.exports = { sequelize, Track };
