import { Model, DataTypes } from "sequelize";
import { sequelize } from "./sequelize.client.js";

export class User extends Model {}

User.init(
  {
    lastname: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    firstname: {
      type: DataTypes.STRING,
      allowNull: false, // ✅ Correction du typo (était allownull)
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, // ✅ Contrainte d'unicité sur l'email
      validate: {
        isEmail: true // ✅ Validation email au niveau du modèle
      }
    },
    password: { 
      type: DataTypes.STRING, 
      allowNull: false 
    },
    role: {
      type: DataTypes.ENUM('user', 'admin'),
      defaultValue: 'user',
      allowNull: false // ✅ Rendre le rôle obligatoire
    }
  },
  {
    sequelize,
    modelName: "User",
    tableName: "user",
  }
);