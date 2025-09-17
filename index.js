const app = require('./app');
const config = require('./config/config');
const port = config.app.port;
const localhost = '127.0.0.1';
app.listen(port, localhost, (req,res)=>{
    console.log(`Server is running at http://${localhost}:${port}`);
})