import { jest } from "@jest/globals";
import { orderController } from "../controllers/order.controller.js";
import { Order, Tree } from "../models/index.js";
import { httpStatusCodes } from "../errors/http.errors.js";

// On force les méthodes Sequelize à être des mocks pour contrôler leur comportement
Order.findByPk = jest.fn();
Tree.findByPk = jest.fn();

// ajoute un arbre à une commande.
// Le test vérifie que si la commande n’existe pas, la fonction répond bien avec un 404
describe("orderController", () => {
    
  describe("addTreeToOrderById", () => {
    test("retourne 404 si la commande n'existe pas", async () => {
      // Arrange (préparation du scénario)
      // On simule une commande inexistante, mais un arbre valide
      Order.findByPk.mockResolvedValue(null); // commande inexistante
      Tree.findByPk.mockResolvedValue({}); // arbre existe
      const req = { body: { orderId: 1, treeId: 2, quantity: 1 } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      // Act (exécution de la fonction à tester)
      await orderController.addTreeToOrderById(req, res);

      // Assert (vérification du résultat attendu)
      // Comme la commande n’existe pas, on s’attend à un retour HTTP 404
      expect(res.status).toHaveBeenCalledWith(httpStatusCodes.NOT_FOUND);
    });
  });

  // retourne tous les arbres d’une commande donnée.
  // Le test vérifie que si la commande n’existe pas, la fonction répond aussi avec un 404
  describe("getTreesForOrderById", () => {
    test("retourne 404 si la commande n'existe pas", async () => {
      // Arrange
      // On simule une commande inexistante (findByPk retourne null)
      Order.findByPk.mockResolvedValue(null);
      const req = { params: { orderId: 123 } };
      const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };

      // Act
      await orderController.getTreesForOrderById(req, res);

      // Assert
      // Comme la commande n’existe pas, on s’attend aussi à un retour HTTP 404
      expect(res.status).toHaveBeenCalledWith(httpStatusCodes.NOT_FOUND);
    });
  });
});
