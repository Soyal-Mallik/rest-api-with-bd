const express = require('express');
const app = express();
const cors = require('cors');
const bodyparser = require('body-parser');
const userRouter = require('./routes/user.route');
require('./config/db');
app.use(cors());
app.use(bodyparser.urlencoded({extended:true}));
app.use(bodyparser.json());
app.use("/users", userRouter);

//HOME ROUTE
app.get("/", (req, res)=>{
    res.sendFile(__dirname+ "/views/home.html");
})

//ROUTE NOT FOUND ERROR HANDLE
app.use((req, res, next)=>{
    res.status(404).json({message : "Route not found"});
})
//SERVER ERROR HANDLE
app.use((req, res, next, error)=>{
    res.status(500).json(error.message);
})


module.exports = app;