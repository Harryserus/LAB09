import express from "express";
import path from "path";
import {
  home,
  listBooks,
  searchBooks,
  createBook,
} from "./controllers/bookController";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "src", "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(process.cwd(), "public")));

app.get("/", home);
app.get("/books", listBooks);
app.get("/books/search", searchBooks);
app.post("/books", createBook);

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
