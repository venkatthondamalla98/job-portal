const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbConfig");
const User = require("./User");
const Job = require("./Job");

const Application = sequelize.define("Application", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  status: { type: DataTypes.ENUM("applied", "accepted", "rejected"), defaultValue: "applied" },
}, { timestamps: true });

// Relations
Application.belongsTo(User, { foreignKey: "userId" });
User.hasMany(Application, { foreignKey: "userId" });

Application.belongsTo(Job, { foreignKey: "jobId" });
Job.hasMany(Application, { foreignKey: "jobId" });

module.exports = Application;
