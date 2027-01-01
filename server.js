const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  author: { type: String, required: true, trim: true },
  isbn: { type: String, required: true, unique: true, trim: true },
  publishedYear: {
    type: Number,
    required: true,
    min: 1000,
    max: new Date().getFullYear() + 1,
  },
  available: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email"],
  },
  phone: { type: String, required: true, trim: true },
  createdAt: { type: Date, default: Date.now },
});

const Book = mongoose.model("Book", bookSchema);
const Member = mongoose.model("Member", memberSchema);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Library API is running" });
});

// Books CRUD
app.post("/books", async (req, res) => {
  const book = await Book.create(req.body);
  res.status(201).json(book);
});

app.get("/books", async (req, res) => {
  const books = await Book.find();
  res.status(200).json(books);
});

app.get("/books/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.status(200).json(book);
});

app.put("/books/:id", async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { returnDocument: "after", runValidators: true }
  );
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.status(200).json(book);
});

app.delete("/books/:id", async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) {
    return res.status(404).json({ error: "Book not found" });
  }
  res.status(200).json({ message: "Book deleted", book });
});

// Members CRUD
app.post("/members", async (req, res) => {
  const member = await Member.create(req.body);
  res.status(201).json(member);
});

app.get("/members", async (req, res) => {
  const members = await Member.find();
  res.status(200).json(members);
});

app.get("/members/:id", async (req, res) => {
  const member = await Member.findById(req.params.id);
  if (!member) {
    return res.status(404).json({ error: "Member not found" });
  }
  res.status(200).json(member);
});

app.put("/members/:id", async (req, res) => {
  const member = await Member.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { returnDocument: "after", runValidators: true }
  );
  if (!member) {
    return res.status(404).json({ error: "Member not found" });
  }
  res.status(200).json(member);
});

app.delete("/members/:id", async (req, res) => {
  const member = await Member.findByIdAndDelete(req.params.id);
  if (!member) {
    return res.status(404).json({ error: "Member not found" });
  }
  res.status(200).json({ message: "Member deleted", member });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON body" });
  }
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ error: err.message });
  }
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || "field";
    return res.status(409).json({
      error: `Duplicate ${field}: a record with that value already exists`,
    });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

async function start() {
  try {
    const uri =
      process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/library_db";
    await mongoose.connect(uri);
    await Book.init();
    await Member.init();
    app.listen(PORT, () => {
      console.log(`Library API running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Startup failed:", error.message);
    process.exit(1);
  }
}

start();