import { UserController } from "../controllers/UserController.js";

export default async function userRoutes(app) {
    app.get("/users", UserController.listar);
}
