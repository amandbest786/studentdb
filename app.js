const express = require('express');
const app = express();

const sequelize = require('./connection');
const studentRoutes = require('./routes/studentRoutes');

app.use(express.json());

app.use('/',studentRoutes);

sequelize.sync()
.then(()=>{
    app.listen(3000,()=>{
        console.log("Server running on port 3000");
    });
})
.catch(err=>console.log(err));