import { Users } from "../data/users.js";

export function getUsers(req, res) {
    res.json(Users)
}

// get por id
export function getUsersId(req, res) {
    const id = req.params.id

    const user = Users.find(u => u.id === id)

    if(!user) {
        return res.status(404).json({
            mensagem: 'usuário não encontrado'
        })
    }

    res.json(user)
}

// post
export function setUsers(req, res) {
    const { nome, ativo } = req.body

    // define o novo id automaticamente
    const newId = Users.length > 0
    ? Users[Users.length - 1].id + 1 : 1;

    // verifica se as informações não estão faltando
    if(!nome || typeof ativo !== Boolean) {
        return res.status(400).json({
            mensagem: 'Insira todas as informações do usuário antes de adicioná-lo'
        })
    }
    
    // cria o novo usuário
    const newUser = {
        id: newId,
        nome: nome,
        ativo: ativo
    }

    // adiciona o novo usuário
    Users.push(newUser)
    res.status(201).json({
        mensagem: 'Usuário cadastrado com sucesso!'
    })
}

// delete
export function deleteUser(req, res) {
    const id = req.params.id

    const index = Users.findIndex(u => u.id == id)

    if(index === -1) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado'
        })
    }

    Users.splice(index, 1)
    res.status(204).send()
}

// put
export function putUsers(req, res) {
    const id = req.params.id
    const user = req.body

    const index = Users.findIndex(u => u.id == id)

    if(index === -1) {
        return res.status(404).json({
            message: 'Usuário não encontrado'
        })
    }

    if(!user.nome || user.ativo === undefined) {
        return res.status(400).json({
            mensagem: 'Atualize todos os campos do usuário'
        })
    }

    const updatedUser = {
        id: id,
        nome: user.nome,
        ativo: user.ativo
    }

    Users[index] = updatedUser
    res.status(200).json({
        message: 'Usuário atualizado com sucesso',
        user: updatedUser
    })
}

// patch
export function patchUsers(req, res) {
    const id = req.params.id
    const user = req.body

    const index = Users.findIndex(u => u.id == id)

    if(index === -1) {
        return res.status(404).json({
            message: 'Usuário não encontrado'
        })
    }

    const existingUser = Users[index]

    const updatedUser = {
        id: id,
        nome: user.nome !== undefined ? user.nome : existingUser.nome,
        ativo: user.ativo !== undefined? user.ativo : existingUser.ativo
    }

    Users[index] = updatedUser
    res.status(200).json({
        message: 'Usuário atualizado com sucesso',
        user: updatedUser
    })
}