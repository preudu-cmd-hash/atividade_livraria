import express from 'express';
import router from './routes/users.routes.js';
import routerBooks from './routes/books.routes.js'

const app = express()
const port = 8080

app.use(express.json())
app.use(router)
app.use(routerBooks)


app.listen(port, () => {
    console.log(`Servidor rodando em: http://localhost:${port}`)
})