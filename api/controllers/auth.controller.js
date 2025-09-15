import Joi from "joi";
import jwt from "jsonwebtoken";
import argon2 from "argon2";
import { HttpBadRequestError, HttpConflictError, httpStatusCodes, HttpUnauthorizedError } from "../errors/http.errors.js";
import { User } from "../models/index.js";

export const authController = {
  async registerUser(req, res) {
    // Définir un schéma extrait du dossier `api/schemas`)
    const registerUserSchema = Joi.object({
      firstname: Joi.string().min(2).trim().required(),
      lastname: Joi.string().min(2).trim().required(), 
      email: Joi.string().email().required(), // ✅ Validation email améliorée
      password: Joi.string().min(8).regex(/[0-9]/).regex(/[a-z]/).regex(/[A-Z]/).required(), 
    });
    
    const { firstname, lastname, email, password } = Joi.attempt(req.body, registerUserSchema);

    // Vérifier si l'email n'est pas déjà pris
    const alreadyExistingUser = await User.findOne({ where: { email } });
    if (alreadyExistingUser) {
      throw new HttpConflictError("Cet email est déjà utilisé");
    }

    // Hacher le mot de passe
    const hashedPassword = await argon2.hash(password);

    // Enregistrer l'utilisateur
    const createdUser = await User.create({
      firstname,
      lastname,
      email,
      password: hashedPassword
    });

    // ✅ Générer le token avec l'ID correct
    const token = jwt.sign(
      { 
        userId: createdUser.id, 
        firstname: createdUser.firstname, 
        lastname: createdUser.lastname, 
        email: createdUser.email, // ✅ Ajout de l'email
        role: createdUser.role 
      },
      process.env.JWT_SECRET,
      { expiresIn: "24h" } // ✅ Durée plus longue
    );

    // ✅ Cookie sécurisé
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production', // ✅ Sécurisé en production
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000 // 24h en millisecondes
    });

    // Réponse
    res.status(httpStatusCodes.CREATED).json({
      token,
      user: {
        id: createdUser.id,
        firstname: createdUser.firstname,
        lastname: createdUser.lastname,
        email: createdUser.email, // ✅ Inclure l'email
        role: createdUser.role,
        created_at: createdUser.created_at,
        updated_at: createdUser.updated_at
      }
    });
  },

  async loginUser(req, res) {
    const loginUserSchema = Joi.object({
      email: Joi.string().email().required(), // ✅ Validation email
      password: Joi.string().required() 
    });

    const { email, password } = Joi.attempt(req.body, loginUserSchema);

    // ✅ Récupérer l'utilisateur avec tous les champs nécessaires
    const user = await User.findOne({ 
      where: { email },
      attributes: ['id', 'firstname', 'lastname', 'email', 'password', 'role', 'created_at', 'updated_at'] // ✅ Inclure l'ID !
    }); 

    if (!user || !user.password) {
      throw new HttpUnauthorizedError("Email ou mot de passe incorrect");
    }
    
    // Vérifier le mot de passe
    const isMatching = await argon2.verify(user.password, password);
    if (!isMatching) {
      throw new HttpUnauthorizedError("Email ou mot de passe incorrect");
    }

    // ✅ Générer le token avec toutes les infos
    const token = jwt.sign(
      { 
        userId: user.id, 
        firstname: user.firstname, 
        lastname: user.lastname, 
        email: user.email,
        role: user.role 
      }, 
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    // ✅ Cookie sécurisé
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000 // 24h
    });

    // Réponse
    res.json({
      token,
      user: {
        id: user.id,
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        role: user.role,
        created_at: user.created_at,
        updated_at: user.updated_at
      }
    });
  },

  async getCurrentUserInfo(req, res) {
    const userId = req.userId;
    
    const user = await User.findByPk(userId, { 
      attributes: { exclude: ["password"] }
    });

    if (!user) {
      throw new HttpUnauthorizedError("Utilisateur non trouvé");
    }

    res.json(user);
  },

  // ✅ Nouvelle méthode pour la déconnexion
  async logoutUser(req, res) {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax'
    });
    
    res.json({ message: "Déconnexion réussie" });
  }
};