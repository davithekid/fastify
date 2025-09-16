import Books from "../model/Book.js";
import Borrowed from "../model/Borrowed.js";
import User from "../model/User.js";

export default class BorrowedController {

    static async getAll(request, reply) {
        try {
            const borroweds = await Borrowed.findAll();
            return reply.status(200).send(borroweds);
        } catch (error) {
            return reply.status(500).send({ error: "Failed to fetch borroweds" })
        }
    }

    static async borrowedBook(request, reply) {
        try {
            const { user_id, book_id } = request.body;


            const user = await User.findByPk(user_id);
            if (!user) {
                return reply.status(404).send({ error: "User not found" });
            }


            const book = await Books.findByPk(book_id);
            if (!book) {
                return reply.status(404).send({ error: "book not found" });
            }
            if (book.status === "borrowed") {
                return reply.status(400).send({ error: "this book is already borrowed" })
            }

            const borrowed = await Borrowed.create({ user_id, book_id });
            await book.update({ status: "borrowed" });
            return reply.status(201).send(borrowed);
        } catch (err) {
            request.log.error(err);
            return reply.status(500).send({ error: "Failed to create borrowed record" });
        }
    }

    static async returnBook(request, reply) {
        try {

            const { id } = request.params;
            const { status } = request.body;
            const borrowed = await Borrowed.findByPk(id);

            if (!borrowed) {
                return reply.status(404).send({ error: "Borrowed not fouded" });
            }

            await borrowed.update({
                status
            })

            return reply.status(200).send(borrowed);
        } catch (err) {
            return reply.status(500).send({ error: "Failed to create borrowed record" });
        }
    }

}