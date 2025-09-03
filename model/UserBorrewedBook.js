import { Model, DataTypes } from "sequelize";
import sequelize from "../config/database.js";

export default class UserBorrewedBook extends Model {}

UserBorrewedBook.init({
    user_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
    },
    user_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    total_borrowed_books: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    sequelize,
    tableName: 'user_borrowed_books',
    timestamps: false
})