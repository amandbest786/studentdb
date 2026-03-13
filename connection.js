const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('studentdb','root','arijit03',{
    host:'localhost',
    dialect:'mysql'
});

module.exports = sequelize;