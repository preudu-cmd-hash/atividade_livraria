import { Router } from "express";
import { deleteUser, getUsers, getUsersId, patchUsers, putUsers, setUsers } from "../controller/users.controller.js";

const router = Router()

router.get('/users', getUsers)

router.get('/users/:id', getUsersId)

router.post('/users', setUsers)

router.delete('/users/:id', deleteUser)

router.put('/users/:id', putUsers)

router.patch('/users/:id', patchUsers)

export default router