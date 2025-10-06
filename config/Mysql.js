
const { Sequelize,DataTypes } = require('sequelize');

const sequelize = new Sequelize('gun_stor_db', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql', 

});



const db={}
db.sequelize=sequelize
db.Gun=require("../model/gun")(sequelize,DataTypes)



module.exports = db;  
