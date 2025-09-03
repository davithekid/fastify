import LivroController from "../controllers/BookController.js";

export default async function bookRoutes(app) {
    app.get("/users", LivroController.getAll);
    app.post("/users", LivroController.create);
    app.get("/users/:id", LivroController.getById);
    app.put("/users/:id", LivroController.update);
    app.delete("/users/:id", LivroController.delete);
}