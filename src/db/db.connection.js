import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("socialdb", "root", "123456789", {
  host: "localhost",
  dialect: "mysql",
  port: 3307,
});

export const syncDB = async () => {
  try {
    await sequelize.sync({ alter: false, force: false });
    console.log("All models were synchronized successfully.");
  } catch (err) {
    console.error("Sync failed:", err);
  }
};
export const testDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};
