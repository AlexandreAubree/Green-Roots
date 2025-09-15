import "dotenv/config";
import express from "express";
import { apiRouter } from "./routers/index.js";
import cors from "cors";
import { xss } from "express-xss-sanitizer";
import cookieParser from 'cookie-parser';

const port = process.env.PORT || 3000;

const app = express();

// On va venir ajouter un middleware permettant de définir la politique des CORS (Cross Origin Resource Sharing)
// Avec ce middleware, j'autorise un service tiers à accéder à mon API, quelqu'il soit
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE"],
  })
);
//trop bien les arbres
// Middleware pour parser les données JSON entrantes
app.use(express.json());

app.use(xss());

app.use(cookieParser());//ajouté après avoir fait un npm install cookie-parser (pour stocker et réutiliser le token dans les cookies)

// test Daniela
app.use((req, res, next) => {
  console.log("👉 Route demandée :", req.method, req.url);
  next();
});

// Avec ce middleware, on va nettoyer les informations reçues de potentielles attaques XSS
//app.use(xss());
// Middleware des routes de l'API
app.use(apiRouter);

// Démarrer le serveur
app.listen(port, () => {
  console.log(`🚀 Api is listening on http://localhost:${port}`);
});
