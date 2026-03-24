import { Router } from "express";
import { deleteUser, getUsers, getUsersId, setUsers } from "../controller/users.controller.js";

const router = Router()

router.get('/users', getUsers)

router.get('/users/:id', getUsersId)

router.post('/users', setUsers)

router.delete('/users/:id', deleteUser)

export default router