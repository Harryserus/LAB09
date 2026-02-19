import fs from "fs";
import path from "path";
import { Book } from "../models/Book";

type DbShape = { books: Book[] };

const dbPath = path.join(process.cwd(), "data", "books.json");

function ensureDb(): void {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify({ books: [] }, null, 2), "utf-8");
  }
}

function readDb(): DbShape {
  ensureDb();
  const text = fs.readFileSync(dbPath, "utf-8").trim();
  if (!text) return { books: [] };
  const parsed = JSON.parse(text) as DbShape;
  if (!parsed || !Array.isArray(parsed.books)) return { books: [] };
  return parsed;
}

function writeDb(db: DbShape): void {
  ensureDb();
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), "utf-8");
}

export function getAllBooks(): Book[] {
  return readDb().books;
}

export function searchBooksByName(name: string): Book[] {
  const q = String(name ?? "")
    .trim()
    .toLowerCase();
  const books = readDb().books;
  if (!q) return books;
  return books.filter((b) => b.bookName.toLowerCase().includes(q));
}

export function addBook(bookName: string): Book {
  const name = String(bookName ?? "").trim();
  if (!name) throw new Error("bookName is required");

  const db = readDb();
  const maxNo =
    db.books.length === 0 ? 0 : Math.max(...db.books.map((b) => b.bookNo));
  const newBook: Book = { bookNo: maxNo + 1, bookName: name };

  db.books.push(newBook);
  writeDb(db);
  return newBook;
}
