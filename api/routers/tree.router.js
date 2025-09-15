import { Router } from "express";
import { treeController } from "../controllers/tree.controller.js";
import { checkId } from "../middlewares/check-id.middleware.js";
import { isAuthed } from "../middlewares/is-authed.middleware.js";
import { isAdmin } from "../middlewares/is-admin.middleware.js";

export const treeRouter = Router();

// récuperer tous les arbres
treeRouter.get("/", treeController.getAll); 

// création d'un arbre
treeRouter.post("/", isAuthed, isAdmin, treeController.create);

// récuperer un arbre par son id
treeRouter.get("/:id", checkId, treeController.getById);

// supprimer un arbre par son id
treeRouter.delete("/:id", isAuthed, isAdmin, checkId, treeController.deleteById);

// mettre à jour un arbre par son id
treeRouter.patch("/:id", isAuthed, isAdmin, checkId, treeController.update);