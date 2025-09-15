import { Model, DataTypes, DATEONLY } from "sequelize";
import { sequelize } from "./sequelize.client.js";


export class Order extends Model {}

Order.init(
    {
  order_date: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  status: {
    type: DataTypes.STRING(20),
    allowNull: false,
  },
  total_price: {
    type: DataTypes.DECIMAL(10,2),
    allowNull: false,
  },
},
{
    sequelize,
    modelName: "Order",
    tableName: "order"
  },
);