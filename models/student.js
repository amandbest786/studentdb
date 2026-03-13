const { DataTypes } = require('sequelize');
const sequelize = require('../connection');

const Student = sequelize.define('student',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    }
});

module.exports = Student;