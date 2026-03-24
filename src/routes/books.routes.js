import { Router } from "express";
import { getBooks } from "../controller/books.controller.js";

const router = Router()

router.get('/books', getBooks)

export default router;