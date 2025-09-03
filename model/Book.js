import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import User from "./User.js";

export default class Books extends Model { }

Books.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    title: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    owner: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    status: {               
        type: DataTypes.ENUM("available", "unavailable", "borrowed"),
        defaultValue: "available",
        allowNull: false
    },
    user_id: {
        type: DataTypes.INTEGER,
        references: { model: User, key: 'id' }
    }
}, {
    sequelize,
    tableName: 'books',
    timestamps: false
})