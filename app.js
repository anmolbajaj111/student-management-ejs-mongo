const express = require("express");
const mongoose = require("mongoose");
const Student = require("./models/Student");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");


app.get("/", async (req, res) => {
    const students = await Student.find();
    res.render("index", { students });
});


app.get("/add", (req, res) => {
    res.render("add");
});

app.post("/add", async (req, res) => {
    await Student.create(req.body);
    res.redirect("/");
});

app.get("/delete/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect("/");
});


// server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});