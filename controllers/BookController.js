import Book from "../model/Book.js";

export default class LivroController {

    static async getAll(request, reply) {
        try {
            const books = await Book.findAll();
            return reply.status(200).send(books);
        } catch (err) {
            return reply.status(500).send({ error: "Error to founded books" })
        }
    }

    static async getById(request, reply) {
        try {
            const { id } = request.params;
            const book = await Book.findByPk(id);

               if(!book) {
                return reply.status(404).send({err: "Book not found."})
            }

            return reply.status(200).send(book)
        } catch (err) {
            return reply.status(500).send({err: "Error to get book by id"});
        }
    }

    static async create(request, reply) {
        try {
            const { tittle, owner } = request.body;
            const book = await Book.create({
                tittle, owner
            })
            return reply.status(201).send(book);
        } catch (err) {
            return reply.status(500).send({ err: "Error to create book" });
        }
    }

    static async update(request, reply) {
        try {
            const { id } = request.params;
            const { tittle, owner } = request.body;

            const book = await Book.findByPk(id);
            if (!book) {
                return reply.status(404).send({ err: "Book not found." })
            }

            await book.update({
                tittle, owner
            })
            reply.status(200).send(book);
        } catch (err) {
            return reply.status(500).send({ err: "Err to updated book." })
        }
    }

    static async delete(request, reply) {
        try {
            const { id } = request.params;
            const book = await Book.findByPk(id);
            if (!book) {
                return reply.status(404).send({ err: "Book not found." })
            }

            await book.destroy();
            return reply.status(200).send({ message: "Deleted with success!!!" })
        } catch (err) {
            return reply.status(500).send({ err: "Err to deleted book" })
        }
    }
}