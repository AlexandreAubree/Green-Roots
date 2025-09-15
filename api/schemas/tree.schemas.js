import Joi from "joi";

// ici on stocke tous les schemas de validation pour les arbres

export const createTreeSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(), 
  description: Joi.string().trim().max(10000),
  species: Joi.string().trim().max(100),
  price: Joi.number().required().positive().precision(2),
  stock: Joi.number().integer().required(), 
});

export const updateTreeSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(), 
  description: Joi.string().trim().max(10000),
  species: Joi.string().trim().max(100),
  price: Joi.number().required().positive().precision(2),
  stock: Joi.number().integer().required(),
})
