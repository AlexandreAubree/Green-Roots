import { HttpForbiddenError } from "../errors/http.errors.js";

export function isAdmin(req, res, next) {
  // Récupérer le rôle de l'utilisateur qui a été ajouté à `req` via le middleware `isAuthed`
  const userRole = req.userRole;

  if (userRole === "admin") {
    next();
  } else {
    throw new HttpForbiddenError("Vous devez être un admin pour accéder à cette route");
  }
}
