import { Books } from '../data/books.js'

// get dos livros
export function getBooks(req, res) {
    res.status(200).json(Books)
}

// post dos livros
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

// put dos livros
export function putBooks(req, res) {
    const id = Number(req.params.id)
    const book = req.body

    const index = Books.findIndex(b => b.id === id)

    if(index === -1) {
        return res.status(404).json({
            mensagem: 'Livro não encontrado'
        })
    }

    if(!book.titulo) {
        return res.status(400).json({
            mensagem: 'Insira as informações necessárias'
        })
    }

    const updatedBook = {
        id: id,
        titulo: book.titulo,
        usuarioId: book.usuarioId !== undefined ? book.usuarioId : Books[index].usuarioId
    }

    Books[index] = updatedBook
    res.status(200).json({
        mensagem: 'Livro atualizado com sucesso',
        livro: updatedBook
    })
}

// deletar livros
export function deleteBooks(req, res) {
    const id = Number(req.params.id)

    const index = Books.findIndex(b => b.id === id)

    if(index === -1) {
        return res.status(404).json({
            message: 'Livro não encontrado'
        })
    }

    Books.splice(index, 1)
    res.status(204).send()
}