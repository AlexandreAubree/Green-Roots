import Joi from "joi";
import { Tree } from "../models/tree.model.js";
import { createTreeSchema, updateTreeSchema } from "../schemas/tree.schemas.js";
import { httpStatusCodes } from "../errors/http.errors.js";

export const treeController = {

  // récuperer les arbres triés
    async getAll(req, res) {
        try {
          const trees = await Tree.findAll();
          // envoyer les arbres en json au client
          res.status(httpStatusCodes.OK).json(trees);
        } catch (error) {
          console.log('error :>> ', error);
          res.status(httpStatusCodes.INTERNAL_SERVER_ERROR).json('something went wrong');
        }
  },
  // créer une arbre
  async create(req, res) {
    // récuperer les données et les valider (NTUI)
    const data = Joi.attempt(req.body, createTreeSchema);

    // créer l'arbre
    const tree = await Tree.create(data);

    // envoyer l'arbre créé au client
    res.status(httpStatusCodes.CREATED).json(tree);
  },

  // récuperer un arbre par son id
  async getById(req, res) {
    // récuperer l'id de l'arbre souhaité
    const id = req.params.id;

    // récupérer l'arbre qui porte cet id
    const tree = await Tree.findByPk(id);

    // si il n'existe pas
    if (!tree) {
      throw new HttpError("L'arbre recherché n'a pas été trouvé", httpStatusCodes.NOT_FOUND);
    }

    // envoyer l'arbre au client en json
    res.status(httpStatusCodes.OK).json(tree);
  },

  // supprimer un arbre par son id
  async deleteById(req, res) {
    const { id } = req.params; 

    // récupérer l'arbre qui porte cet id
    const tree = await Tree.findByPk(id);

    // si l'arbre n'existe pas
    if (!tree) {
      throw new HttpError("L'arbre recherché n'a pas été trouvé", httpStatusCodes.NOT_FOUND);
    }

    // supprimer cet arbre
    tree.destroy();

    res.status(httpStatusCodes.NO_CONTENT).json();
  },

  // modifier un arbre par son id
  async update(req, res) {
    // récuperer l'id de l'arbre souhaité
    const { id } = req.params;

    // récupérer et valider les données du corps de la requête
    const data = Joi.attempt(req.body, updateTreeSchema);
    const tree = await Tree.findByPk(id);

    if (!tree) {
      throw new HttpError("L'arbre recherché n'a pas été trouvé", httpStatusCodes.NOT_FOUND);
    }

    tree.name = data.name || tree.name;
    await tree.save();

    // envoyer l'arbre mit à jour au client 
    res.status(httpStatusCodes.OK).json(tree);
  },
}