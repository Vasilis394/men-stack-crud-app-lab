const dotenv = require('dotenv');
dotenv.config();

const express = require('express');

const app = express();
const mongoose = require('mongoose');

const Hobby = require('./models/hobbies.js');

const methodOverride = require("method-override"); 
const morgan = require("morgan");

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(morgan("dev"));

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.get("/", async (req, res) => {
  res.render("index.ejs");
});




app.get('/hobbies/new', (req, res) => {
        res.render('hobbies/new.ejs');
});

app.post("/hobbies", async (req, res) => {
  if (req.body.isFun === "on") {
    req.body.isFun = true;
  } else {
    req.body.isFun = false;
  }

  if (req.body.isDangerous === "on") {
    req.body.isDangerous = true;
  } else {
    req.body.isDangerous = false;
  }

  await Hobby.create(req.body);
  res.redirect("/hobbies");
});

app.get("/hobbies", async (req, res) => {
  const allHobbies = await Hobby.find();
  console.log(allHobbies); 
  res.render('hobbies/allHobbies.ejs', {hobbies: allHobbies})
});

app.get("/hobbies/:hobbyId", async (req, res) => {
  const foundHobby = await Hobby.findById(req.params.hobbyId);
  res.render("hobbies/show.ejs", { hobby: foundHobby });
});

app.delete("/hobbies/:hobbyId", async (req, res) => {
  await Hobby.findByIdAndDelete(req.params.hobbyId);
  res.redirect("/hobbies");
});

app.get("/hobbies/:hobbyId/edit", async (req, res) => {
  const foundHobby = await Hobby.findById(req.params.hobbyId);
  res.render("hobbies/edit.ejs", {
    hobby: foundHobby,
  });
});



app.put("/hobbies/:hobbyId", async (req, res) => {
  
  if (req.body.isFun === "on") {
    req.body.isFun = true;
  } else {
    req.body.isFun = false;
  }
  if (req.body.isDangerous === "on") {
    req.body.isDangerous = true;
  } else {
    req.body.isDangerous = false;
  }
  
  
  await Hobby.findByIdAndUpdate(req.params.hobbyId, req.body);

  
  res.redirect(`/hobbies/${req.params.hobbyId}`);
});


app.listen(3001, () => {
  console.log('Listening on port 3001');
});
