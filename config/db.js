const mongose = require('mongoose');
const config = require('./config');
const { default: mongoose } = require('mongoose');
const dbURL = config.db.url;
mongoose.connect(dbURL)
.then(()=>{
    console.log("mongodb atlas is connected");
})
.catch((error)=>{
    console.log(error);
    process.exit(1);
})