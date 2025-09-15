import { User } from "../models/index.js";
import { updateUserSchema, updatePasswordSchema } from "../schemas/register.schemas.js";
import { httpStatusCodes, HttpError } from "../errors/http.errors.js";
import Joi from "joi";
import argon2 from "argon2";

export const userController = {
  //récupérer les utilisateurs
  async getAll(req, res) {
    try {
      const users = await User.findAll();
      // envoyer les utilisateurs en json au client
      res.status(httpStatusCodes.OK).json(users);
    } catch (error) {
      console.log("error :>> ", error);
      res
        .status(httpStatusCodes.INTERNAL_SERVER_ERROR)
        .json("something went wrong");
    }
  },

  // supprimer un utilisateurs par son id
  async deleteById(req, res) {
    const { id } = req.params;

    // récupérer l'utilisateur qui porte cet id
    const user = await User.findByPk(id);

    // si l'utilisateur n'existe pas
    if (!user) {
      throw new HttpError(
        "L'utilisateur recherché n'a pas été trouvé",
        httpStatusCodes.NOT_FOUND
      );
    }

    // supprimer cet utilisateur
    user.destroy();

    res.status(httpStatusCodes.NO_CONTENT).json();
  },

  // modifier un utilisateur par son id
  async updateById(req, res) {
    // récuperer l'id de l'utilisateur souhaité
    const { id } = req.params;

    // récupérer et valider les données du corps de la requête
    const data = Joi.attempt(req.body, updateUserSchema);
    const user = await User.findByPk(id);

    if (!user) {
      throw new HttpError(
        "L'utilisateur recherché n'a pas été trouvé",
        httpStatusCodes.NOT_FOUND
      );
    }

    // mettre à jour les champs autorisés // ajout daniela
    if (data.firstname) user.firstname = data.firstname;
    if (data.lastname) user.lastname = data.lastname;
    if (data.email) user.email = data.email;

    // user.name = data.name || user.name;
    await user.save();

    // nettoyer la réponse (pas de password envoyé au client)
    const clean = user.get({ plain: true });
    delete clean.password;

    // envoyer l'utilisateur mit à jour au client
    //res.status(httpStatusCodes.OK).json(user);},
    // envoyer l'utilisateur mis à jour au client
    res.status(httpStatusCodes.OK).json(clean);
  },

  // fonction pour modifier le password
  async updatePassword(req, res) {
    try {
      // Valider le corps de la requête
      const { currentPassword, newPassword } = Joi.attempt(
        req.body,
        updatePasswordSchema
      );

      // Récupérer l’utilisateur connecté (req.userId vient du middleware isAuthed)
      const user = await User.findByPk(req.userId);
      if (!user) {
        throw new HttpError(
          "Utilisateur introuvable",
          httpStatusCodes.NOT_FOUND
        );
      }

      // Vérifier l'ancien mot de passe
      const ok = await argon2.verify(user.password, currentPassword);
      if (!ok) {
        throw new HttpError(
          "Mot de passe actuel incorrect",
          httpStatusCodes.UNAUTHORIZED
        );
      }

      // Hasher le nouveau mot de passe
      user.password = await argon2.hash(newPassword);
      await user.save();

      res.json({ message: "Mot de passe mis à jour avec succès" });
    } catch (err) {
      console.error("updatePassword error:", err);

      if (err.isJoi) {
        return res.status(httpStatusCodes.BAD_REQUEST).json({
          error: "Données invalides",
          details: err.details,
        });
      }

      res
        .status(err.statusCode || httpStatusCodes.INTERNAL_SERVER_ERROR)
        .json({ error: err.message || "Erreur serveur" });
    }
  },
};