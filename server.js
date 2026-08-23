require("dotenv").config();

const express = require("express");

const app = express();

app.use(express.json());

app.use(express.static("public"));

app.post("/user", (req, res) => {
    const { name, email} = req.body;

    if (!name || !email){

        return res.status(400).send("name and email are required");
    } 

    res.send(`hello, ${name}!`);

});

app.get("/user/:id", (req, res) => {

    const id = req.params.id;

    res.json({

        id: id,

        name: "clinton kinoti",

        email: "proffcc7@gmail.com"

    });

});

app.listen(process.env.PORT, () => {

    console.log(`server is on port ${process.env.PORT}`);

});