const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "job_portal",   // database name
  "postgres",     // username
  "venkat",       // password
  {
    host: "localhost",
    dialect: "postgres",
    logging: false,

    // Connection pool configuration
    pool: {
      max: 10,  
      min: 0,
      acquire: 30000, 
      idle: 10000
    }
  }
);

module.exports = sequelize;
