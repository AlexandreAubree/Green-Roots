import { Model, DataTypes, DATEONLY } from "sequelize";
import { sequelize } from "./sequelize.client.js";


export class Contain extends Model {}

Contain.init(
{
 quantity: {
  type: DataTypes.INTEGER,
  allowNull: false,
  },
  price: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }
},
{
 sequelize,
 modelName: "Contain",
 tableName: "contain",
}
)