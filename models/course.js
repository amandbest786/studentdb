const { DataTypes } = require('sequelize');
const sequelize = require('../connection');

const Course = sequelize.define('course',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    courseName:{
        type:DataTypes.STRING,
        allowNull:false
    }
});

module.exports = Course;