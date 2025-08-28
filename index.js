const express = require("express")
const app = express();
const pool = require("./db")

app.use(express.json())

//ROUTES

//Get All Todo_task
app.get("/todos", async (req, res) => {
    try{
        const allTodos = await pool.query("SELECT * FROM todo")

        return res.status(200).json(allTodos.rows)
    } catch(error){
        console.log(error.message);
    }
})


//Create A Todo_task
app.post("/todos", async (req, res) => {
    try {
        const { description } = req.body
        const newTodo = await pool.query(
            "INSERT INTO todo (description) VALUES ($1) RETURNING *",
            [description]
        )

        return res.status(200).json(newTodo.rows[0])
    } catch (err){
        console.log(err.message);
    }
})



app.listen(3000, () => {
    console.log("Server running on PORT:3000");
})