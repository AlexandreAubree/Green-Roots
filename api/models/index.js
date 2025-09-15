import { User } from "./user.model.js";
import { Tree } from "./tree.model.js";
import { sequelize } from "./sequelize.client.js";
import { Order } from "./order.model.js";
import { Contain } from "./order_tree.model.js";

// Les associations

//USER <-> ORDER : One to Many
User.hasMany(Order, { foreignKey: 'userId' });
Order.belongsTo(User, { foreignKey: 'userId' });

//ORDER <-> TREE via table d'association CONTAIN pour les quantités
Order.belongsToMany(Tree, { through: Contain, foreignKey: 'order_id', otherKey: 'tree_id' });
Tree.belongsToMany(Order, { through: Contain, foreignKey: 'tree_id', otherKey: 'order_id' });


export { User, Order, Tree, Contain, sequelize };