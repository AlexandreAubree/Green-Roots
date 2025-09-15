import Joi from "joi";

export const registerUserSchema = Joi.object({
  firstname: Joi.string().min(2).trim().required(),
  lastname: Joi.string().min(2).trim().required(), 
  email: Joi.string().required(),
  password: Joi.string().min(8).regex(/[0-9]/).regex(/[a-z]/).regex(/[A-Z]/).required(), // - password : au moins 8 caractères, 1 chiffre, 1 majuscule, 1 minuscule
});

export const updateUserSchema = Joi.object({
  firstname: Joi.string().min(2).trim().optional(), // .required() retiré car on n'est pas obligé de modifier le nom, prenom et email en mm temps (Daniela)
  lastname: Joi.string().min(2).trim().optional(), 
  email: Joi.string().optional(),
  password: Joi.string().min(8).regex(/[0-9]/).regex(/[a-z]/).regex(/[A-Z]/).optional(), // required modifié en optional daniela 
}).min(1); // au moins un champ requis

// ajout Daniela pour la modif du password
export const updatePasswordSchema = Joi.object({
  currentPassword: Joi.string().required(),
  newPassword: Joi.string().min(8).regex(/[0-9]/).regex(/[a-z]/).regex(/[A-Z]/).required(),
});