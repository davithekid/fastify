import LivroController from "../controllers/BookController.js";

export default async function bookRoutes(app) {
    app.get("/books", LivroController.getAll);
    app.post("/books", LivroController.create);
    app.get("/books/:id", LivroController.getById);
    app.put("/books/:id", LivroController.update);
    app.delete("/books/:id", LivroController.delete);
}