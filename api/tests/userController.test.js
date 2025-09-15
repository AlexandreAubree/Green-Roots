import { jest } from "@jest/globals";
import { userController } from "../controllers/user.controller.js";
import { User } from "../models/index.js";
import { httpStatusCodes, HttpError } from "../errors/http.errors.js";

// On remplace la vraie méthode Sequelize User.findByPk par une fonction factice (mock)
// Cela évite d'appeler la base de données et nous permet de contrôler son comportement
User.findByPk = jest.fn();

// Fonction utilitaire qui simule un objet `res` (la réponse Express).
// On mocke `status` et `json` pour pouvoir vérifier plus tard s'ils ont été appelés
const makeRes = () => ({
  status: jest.fn().mockReturnThis(),
  json: jest.fn(),
});

describe("userController", () => {
  describe("deleteById", () => {
    test("retourne 404 si l'utilisateur n'existe pas", async () => {
      // Arrange
      // On simule le cas où l'utilisateur n'existe pas en BDD
      User.findByPk.mockResolvedValue(null);

      // On crée une requête factice avec un id utilisateur
      const req = { params: { id: 123 } };

      // On crée une réponse factice
      const res = makeRes();

      // Act + Assert
      // On appelle la méthode du contrôleur
      // Comme on attend une erreur HttpError, on utilise `.rejects`
      await expect(userController.deleteById(req, res)).rejects.toEqual(
        new HttpError(
          "L'utilisateur recherché n'a pas été trouvé",
          httpStatusCodes.NOT_FOUND
        )
      );
    });
  });
});
