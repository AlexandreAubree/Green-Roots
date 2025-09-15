import { Model, DataTypes } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class Tree extends Model {}

Tree.init(
  {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    species: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    stock: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    photo: {
      type: DataTypes.STRING,
      allownull: true,
    },
  },
  {
    sequelize,
    modelName: "Tree",
    tableName: "tree",
  }
);
