const mysql = require("mysql2");
const db = mysql.createConnection({

    host: "localhost",
    user: "root",
    password: "sama@7860641531@maya@anil",
    database:"todoapp"
});
db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
    }
    else{
        console.log("Database Connected Successfully");

    }

    });
    module.exports = db;








