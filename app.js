const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(cors());

const DATA_FILE = "./books.json";

function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
  }
  const data = fs.readFileSync(DATA_FILE);
  return JSON.parse(data);
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.post("/books", (req, res) => {
  const books = readData();
  const newBook = {
    id: Date.now(),
    title: req.body.title,
    // author: req.body.author,
    // year: req.body.year,
  };
  books.push(newBook);
  writeData(books);
  res.status(201).json(newBook);
});

app.get("/books", (req, res) => {
  const books = readData();
  res.json(books);
});

app.get("/books/:id", (req, res) => {
  const books = readData();
  const book = books.find((b) => b.id == req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});

app.put("/books/:id", (req, res) => {
  const books = readData();
  const index = books.findIndex((b) => b.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Book not found" });
  books[index] = { ...books[index], ...req.body };
  writeData(books);
  res.json(books[index]);
});

app.delete("/books/:id", (req, res) => {
  const books = readData();
  const filtered = books.filter((b) => b.id != req.params.id);
  if (books.length === filtered.length)
    return res.status(404).json({ message: "Book not found" });
  writeData(filtered);
  res.json({ message: "Book deleted" });
});

// ...existing code...

// Route index
app.get("/", (req, res) => {
  res.send("Ini halaman index");
});

// Route student
app.get("/student", (req, res) => {
  res.send("Ini halaman student");
});

// Menampilkan semua routes di terminal
app._router.stack
  .filter(r => r.route)
  .forEach(r => {
    const methods = Object.keys(r.route.methods).join(', ').toUpperCase();
    console.log(`${methods} ${r.route.path}`);
  });

// ...existing code...
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
