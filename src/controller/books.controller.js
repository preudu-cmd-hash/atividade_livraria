import { Books } from '../data/books.js'

export function getBooks(req, res) {
    res.status(200).json(Books)
}

export function setBooks(req, res) {
    const book = req.body

    const newId = Books.length > 0
    ? Books[Books.length -1].id +1 : 1

    if(!book.titulo) {
        return res.status(400).json({
            mensagem: "Adicione um título ao livro"
        })
    }

    const newBook = {
        id: newId,
        titulo:book.titulo,
        usuarioId: null
    }

    Books.push(newBook)
    res.status(201).json({
        mensagem: 'livro cadastrado com sucesso',
        livro: newBook
    })
}