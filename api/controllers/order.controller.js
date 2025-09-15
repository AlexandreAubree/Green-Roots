import { httpStatusCodes } from "../errors/http.errors.js";
import { Order, Tree } from "../models/index.js"

export const orderController = {

  // Créer une nouvelle commande
  async createOrder (req, res) {
    try {
      console.log('Creating order with data:', req.body);
      console.log('User from middleware:', req.user);
      
      const userId = req.userId;
      const { trees, total_price } = req.body; // trees = [{id, quantity}, ...], total = prix total

      // Validation des données
      if (!trees || !Array.isArray(trees) || trees.length === 0) {
        return res.status(httpStatusCodes.BAD_REQUEST).json({
          error: 'Les données des arbres sont requises'
        });
      }

      if (!total_price || total_price <= 0) {
        return res.status(httpStatusCodes.BAD_REQUEST).json({
          error: 'Le total de la commande doit être positif'
        });
      }

      console.log('Creating order for user:', userId, 'with total:', total_price);

      // Créer la commande
      const order = await Order.create({
        userId: userId,
        total_price: parseFloat(total_price),
        status: 'confirmed'
      });

    console.log('Order created with ID:', order.id);

    // You may want to return the created order or a success message
    res.status(httpStatusCodes.CREATED).json({
      message: 'Commande créée avec succès',
      orderId: order.id
    });
  } 
  catch (err) {
    console.error('Erreur lors de la création de la commande:', err);
    console.error('Stack trace:', err.stack);
    console.error('Request body:', req.body);
    console.error('User:', req.user);
    
    res.status(httpStatusCodes.INTERNAL_SERVER_ERROR).json({
      error: 'Erreur lors de la création de la commande',
      details: err.message,
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }
},

// Récupérer toutes les commandes d'un utilisateur
async getUserOrders (req, res) {
  try {
    console.log('Getting orders for user:', req.user);
    const userId = req.userId; // L'ID de l'utilisateur connecté depuis le middleware isAuthed

    const orders = await Order.findAll({
      where: { userId: userId },
      include: [
        {
          model: Tree,
          through: { 
            attributes: ['quantity'] 
          }
        }
      ],
      order: [['created_at', 'DESC']] // Les commandes les plus récentes en premier
    });

    console.log('Found orders:', orders.length);
    res.json(orders);
  } catch (err) {
    console.error('Erreur lors de la récupération des commandes:', err);
    console.error('Stack trace:', err.stack);
    res.status(httpStatusCodes.INTERNAL_SERVER_ERROR).json({
      error: 'Erreur lors de la récupération des commandes',
      details: err.message
    });
  }
},

// On ajoute un arbre à la commande
async addTreeToOrderById (req, res) {
  const { orderId, treeId, quantity } = req.body;
  try {
    const order = await Order.findByPk(orderId);
    const tree = await Tree.findByPk(treeId);
    if (!order || !tree) return res.status(httpStatusCodes.NOT_FOUND);

    await order.addTree(tree, { through: { quantity } });
    res.json({ message: 'Arbre ajouté à la commande' });
  } catch (err) {
    res.status(httpStatusCodes.INTERNAL_SERVER_ERROR);
  }
},


// on modifie la quantité d'un arbre dans la commande
async updateQuantityById (req, res) {
  const { orderId, treeId, quantity } = req.body;
  try {
    const order = await Order.findByPk(orderId);
    const tree = await Tree.findByPk(treeId);
    if (!order || !tree) return res.status(httpStatusCodes.NOT_FOUND);

    await order.addTree(tree, { through: { quantity } }); // Sequelize écrase la quantité existante
    res.json({ message: 'Quantité mise à jour' });
  } catch (err) {
    res.status(httpStatusCodes.INTERNAL_SERVER_ERROR);
  }
},

// on suprimme un arbre de la commande
async removeTreeFromOrderById (req, res) {
  const { orderId, treeId } = req.body;
  try {
    const order = await Order.findByPk(orderId);
    const tree = await Tree.findByPk(treeId);
    if (!order || !tree) return res.status(httpStatusCodes.NOT_FOUND);

    await order.removeTree(tree);
    res.json({ message: 'Arbre retiré de la commande' });
  } catch (err) {
    res.status(httpStatusCodes.INTERNAL_SERVER_ERROR);
  }
},

// on récupère les arbre de la commande par l'id de la commande
async getTreesForOrderById (req, res) {
  const { orderId } = req.params;
  try {
    const order = await Order.findByPk(orderId, {
      include: {
        model: Tree,
        through: { attributes: ['quantity'] }
      }
    });
    if (!order) return res.status(httpStatusCodes.NOT_FOUND);

    res.json(order.Trees);
  } catch (err) {
    res.status(httpStatusCodes.INTERNAL_SERVER_ERROR)
  }
}
}
