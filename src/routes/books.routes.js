import { Router } from "express";
import { getBooks, putBooks, setBooks } from "../controller/books.controller.js";

const router = Router()

router.get('/books', getBooks)

router.post('/books', setBooks)

router.put('/users/:id', putBooks)

export default router;