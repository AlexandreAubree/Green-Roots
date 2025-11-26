import "dotenv/config";
import express from "express";
import { apiRouter } from "./routers/index.js";
import cors from "cors";
import { xss } from "express-xss-sanitizer";
import cookieParser from 'cookie-parser';
import helmet from "helmet";
import rateLimit from "express-rate-limit";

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

// Middleware pour parser les données JSON entrantes
app.use(express.json());

// Middleware pour sécuriser les en-têtes HTTP
app.use(helmet());


// Middleware de limitation du nombre de requêtes
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limite chaque IP à 100 requêtes par fenêtre
  message: 'Trop de requêtes venant de cette IP, veuillez réessayer plus tard.'
});
app.use('/api/',limiter);

// Middleware pour protéger contre les attaques XSS
app.use(xss());

app.use(cookieParser());//ajouté après avoir fait un npm install cookie-parser (pour stocker et réutiliser le token dans les cookies)

// Middleware de logging simple
app.use((req, res, next) => {
  console.log("👉 Route demandée :", req.method, req.url);
  next();
});

// On utilise le routeur principal pour toutes les routes commençant par /api
app.use(apiRouter);

// Démarrer le serveur
app.listen(port, () => {
  console.log(`🚀 Api is listening on http://localhost:${port}`);
});
