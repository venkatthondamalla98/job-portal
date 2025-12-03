const { DataTypes } = require("sequelize");
const sequelize = require("../config/dbConfig");
const User = require("./User");

const Job = sequelize.define("Job", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: false },
  positions: { type: DataTypes.INTEGER, allowNull: false },
  filledPositions: { type: DataTypes.INTEGER, defaultValue: 0 },
  isExpired: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { timestamps: true });

// Relations
Job.belongsTo(User, { as: "hr", foreignKey: "hrId" });
User.hasMany(Job, { as: "jobs", foreignKey: "hrId" });

module.exports = Job;
