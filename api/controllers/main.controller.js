import { httpStatusCodes } from "../errors/http.errors.js";

// un contrôleur principal pour l'API
// pour proposer un accueil sur la route `/`
export function mainController(req, res) {
  res.status(httpStatusCodes.OK).json({
    message: "Welcome to the Green Roots API",
    description: "This is the API for the Green Roots application.",
    version: "1.0.0",
    users: "/user",
    trees: "/trees",
    orders: "/order",
    userOrders: "/order/:userId"
  });
}