// Extracted backend portion from the PDF dump.
// This file is kept separate from the static frontend so the code is no longer mixed.

const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

mongoose.connect("mongodb://127.0.0.1/netflix_pro");

const User = mongoose.model("User", {
  email: String,
  password: String,
  profiles: [{ name: String }],
});

const Video = mongoose.model("Video", {
  title: String,
  category: String,
  thumbnail: String,
  url: String,
});

app.post("/register", async (req, res) => {
  const user = new User({
    email: req.body.email,
    password: req.body.password,
    profiles: [{ name: "Main" }],
  });
  await user.save();
  res.json(user);
});

app.post("/login", async (req, res) => {
  const user = await User.findOne({
    email: req.body.email,
    password: req.body.password,
  });

  if (!user) {
    return res.status(401).send("Invalid");
  }

  const token = jwt.sign({ id: user._id }, "secret");
  res.json({ token });
});

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, `${Date.now()}.mp4`),
});

const upload = multer({ storage });

app.post("/upload", upload.single("video"), async (req, res) => {
  const video = new Video({
    title: req.body.title,
    category: req.body.category,
    thumbnail: req.body.thumbnail,
    url: `/uploads/${req.file.filename}`,
  });
  await video.save();
  res.send("Uploaded");
});

app.get("/videos", async (req, res) => {
  const videos = await Video.find();
  res.json(videos);
});

app.get("/videos/:category", async (req, res) => {
  const videos = await Video.find({ category: req.params.category });
  res.json(videos);
});

app.listen(5000, () => {
  console.log("Backend PRO running");
});
