import { Router } from "express";
import { orderController } from "../controllers/order.controller.js";
import { checkId } from "../middlewares/check-id.middleware.js";
import { isAuthed } from "../middlewares/is-authed.middleware.js";
import { isAdmin } from "../middlewares/is-admin.middleware.js";

export const orderRouter = Router();

// Récupérer toutes les commandes de l'utilisateur connecté
orderRouter.get("/:userId", isAuthed, orderController.getUserOrders);

// Créer une nouvelle commande
orderRouter.post("/", isAuthed, orderController.createOrder);

// route pour ajouter un arbre à la commande
orderRouter.post("/:Id", isAuthed, checkId, orderController.addTreeToOrderById);

// route pour récupérer une commande et tous ses arbres
orderRouter.get("/user/:id", isAuthed, checkId, orderController.getTreesForOrderById);

// route pour supprimer un arbre d'une commande
orderRouter.delete("/:id", isAuthed, checkId, orderController.removeTreeFromOrderById);

// route pour modifier la quantité d'un arbre d'une commande
orderRouter.patch("/:id", isAuthed, isAdmin, checkId, orderController.updateQuantityById);