import Book from "../model/Book.js";

export default class LivroController {

    static async getAll(request, reply) {
        try {
            const books = await Book.findAll();
            return reply.status(200).send(books);
        } catch (error) {
            return reply.status(500).send({ error: "Failed to fetch books" })
        }
    }

    static async getById(request, reply) {
        try {
            const { id } = request.params;
            const book = await Book.findByPk(id);

               if(!book) {
                return reply.status(404).send({error: "Book not found."})
            }

            return reply.status(200).send(book)
        } catch (error) {
            return reply.status(500).send({error: "Failed to fetch book by id"});
        }
    }

    static async create(request, reply) {
        try {
            const { title, owner } = request.body;
            const book = await Book.create({
                title, owner
            })
            return reply.status(201).send(book);
        } catch (error) {
            return reply.status(500).send({ error: "Failed to create book" });
        }
    }

    static async update(request, reply) {
        try {
            const { id } = request.params;
            const { title, owner } = request.body;

            const book = await Book.findByPk(id);
            if (!book) {
                return reply.status(404).send({ error: "Book not found." })
            }

            await book.update({
                title, owner
            })
            reply.status(200).send(book);
        } catch (error) {
            return reply.status(500).send({ error: "Error updating book." })
        }
    }

    static async delete(request, reply) {
        try {
            const { id } = request.params;
            const book = await Book.findByPk(id);
            if (!book) {
                return reply.status(404).send({ error: "Book not found." })
            }

            await book.destroy();
            return reply.status(200).send({ message: "Successfully deleted!!!" })
        } catch (error) {
            return reply.status(500).send({ error: "Error deleting book" })
        }
    }
}