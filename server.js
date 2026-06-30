const express = require("express");
const morgan = require("morgan");

const app = express();
const PORT = 3000;


app.use(express.json());


app.use(morgan("dev"));


app.use((req, res, next) => {
    console.log("URL:", req.originalUrl);
    console.log("Method:", req.method);
    console.log("Time:", new Date().toLocaleString());
    console.log("IP:", req.ip);

    next();
});


app.get("/", (req, res) => {
    res.send("Welcome to Express Server");
});


app.get("/user/:id", (req, res) => {
    res.send(req.params.id);
});


app.get("/search", (req, res) => {
    res.json(req.query);
});


app.post("/student", (req, res) => {
    res.json(req.body);
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});