const express = require("express");
const app = express();
const port = 3000;
const path = require("path");

app.use(express.static(path.join(__dirname,"/public/js")));
app.use(express.static(path.join(__dirname,"/public/css")));

app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views",path.join(__dirname, "/views"));


app.get("/", (req, res) => {
    res.render("home");
});

app.get("/rolldice", (req, res) => {
    let diceVal = Math.floor(Math.random() * 6 +1);
    res.render("rolldice.ejs",{diceVal});
});
app.get("/ig/:username",(req,res) =>{
    let { username  } = req.params;
    const instaData = require("./data.json");
    const data = instaData[username];
   console.log(data);
    res.render("instagram.ejs",{data});
})

app.listen(port, () => {
    console.log(`Server is running on ${port}`);
});