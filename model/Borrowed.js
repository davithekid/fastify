import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import User from "./User.js";
import Books from "./Book.js";

export default class Borrowed extends Model {}

Borrowed.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {model: User, key: 'id'}
    },
    book_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {model: Books, key: 'id'}
    },
    status:{
        type: DataTypes.ENUM("borrowed", "return"),
        defaultValue: "borrowed",
        allowNull: false
    }
}, {
    sequelize,
    tableName: "borrowed_books",
    timestamps: false
})