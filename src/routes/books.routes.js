import { Router } from "express";
import { deleteBooks, getBooks, putBooks, setBooks  } from "../controller/books.controller.js";

const router = Router()

router.get('/books', getBooks)

router.post('/books', setBooks)

router.put('/users/:id', putBooks)

router.delete('/books/:id', deleteBooks)

export default router;