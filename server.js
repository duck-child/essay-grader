const express = require("express");
const { gradeEssay, loadSpellChecker } = require("./grader");
const app = express();

app.use(express.json());
const path = require("path");
app.use(express.static(path.join(__dirname, "public")));

app.post("/", (req, res) => {
    const { name, essay } = req.body;
    const { grade, reasons } = gradeEssay(essay);
    res.json({ studentName: name, grade, reasons });
});

async function start() {
    await loadSpellChecker();
    console.log("spell checker loaded");

    app.listen(2020, () => {
        console.log("server running on http://localhost:2020");
    });
}

start();