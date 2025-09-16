import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database.js";

export default class User extends Model { }

User.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    password: {
        type: DataTypes.STRING(255),
        allowNull: false
    }
},
    {
        sequelize,
        tableName: "users",
        timestamps: false
    }
);