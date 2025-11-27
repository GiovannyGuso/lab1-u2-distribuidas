const { db } = require("./models/database");
require("./models/autor");
require("./models/genero");
require("./models/libro");

const migrateModels = async () => {
  try {
    await db.authenticate();
    console.log("Base de datos conectada");
    await db.sync({ alter: true });
    console.log("Modelos migrados correctamente");
    process.exit(0);
  } catch (error) {
    console.log("Error migrando modelos:", error);
    process.exit(1);
  }
};

migrateModels();