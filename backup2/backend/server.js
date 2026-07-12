const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "sama@7860641531@maya@anil",
    database: "todoapp"
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed");
        console.log(err);
    } else {
        console.log("MySQL Connected");
    }
});


// GET all todos
app.get("/todos", (req, res) => {

    const sql = "SELECT * FROM todos";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});


// ADD new todo
app.post("/todos", (req, res) => {

    const { task } = req.body;

    const sql = "INSERT INTO todos(task) VALUES(?)";

    db.query(sql, [task], (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        res.json({
            message:"Task Added",
            id: result.insertId
        });

    });

});


// UPDATE todo
app.put("/todos/:id", (req,res)=>{

    const {id}=req.params;
    const {task,status}=req.body;

    const sql="UPDATE todos SET task=?, status=? WHERE id=?";

    db.query(sql,[task,status,id],(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json({
            message:"Task Updated"
        });

    });

});


// DELETE todo
app.delete("/todos/:id",(req,res)=>{

    const {id}=req.params;

    const sql="DELETE FROM todos WHERE id=?";

    db.query(sql,[id],(err,result)=>{

        if(err){
            return res.status(500).json(err);
        }

        res.json({
            message:"Task Deleted"
        });

    });

});


// Server
app.listen(5000,()=>{
    console.log("Server running on port 5000");
});