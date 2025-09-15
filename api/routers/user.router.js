import { Router } from 'express';
import { userController } from '../controllers/user.controller.js';
import { isAuthed } from "../middlewares/is-authed.middleware.js";
import { checkId } from "../middlewares/check-id.middleware.js";

export const userRouter = Router();

// ajout daniela pour modifier password
userRouter.patch('/me/password', isAuthed, userController.updatePassword);
// Récupérer tous les utilisateurs
userRouter.get('/', userController.getAll);
// Supprimer un utilisateur
userRouter.delete('/:id', isAuthed, checkId, userController.deleteById);
// Modifier un utilisateur
userRouter.patch('/:id', isAuthed, checkId, userController.updateById);