import jwt from 'jsonwebtoken';
import { HttpUnauthorizedError } from '../errors/http.errors.js';

export function isAuthed(req, res, next) {
  const token = req.cookies.token;
  console.log('[AUTH] Cookie reçu :', token);

  if (!token) {
    throw new HttpUnauthorizedError('Token manquant dans les cookies');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;           // ✅ Injecte tout le payload
    req.userId = decoded.userId;  // ✅ Pour compatibilité avec le reste du code
    next();
  } catch (err) {
    console.error(`[AUTH] Erreur de vérification JWT : ${err.message}`);
    throw new HttpUnauthorizedError('Token invalide ou expiré');
  }
}