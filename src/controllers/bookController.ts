import { Request, Response } from "express";
import { addBook, getAllBooks, searchBooksByName } from "../services/fileDb";

export function home(req: Request, res: Response) {
  return res.render("home");
}

export function listBooks(req: Request, res: Response) {
  const books = getAllBooks();
  return res.render("books", { title: "All Books", books });
}

export function searchBooks(req: Request, res: Response) {
  const name = String(req.query.name ?? "");
  const books = searchBooksByName(name);
  return res.render("books", { title: `Search: ${name}`, books });
}

export function createBook(req: Request, res: Response) {
  const bookName = String(req.body.bookName ?? "").trim();
  if (!bookName) return res.status(400).send("bookName is required");

  addBook(bookName);
  return res.redirect("/books");
}
