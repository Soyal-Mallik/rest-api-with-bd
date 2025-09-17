require('dotenv').config();

const dev = {
    app : {
        port : process.env.port || 3000
    },
    db : {
        url : process.env.DB_URL || "mongodb://localhost:27017 userDemoDb"
    }
};
module.exports = dev;
