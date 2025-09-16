import User from "../model/User.js";

export class UserController {

    // list all users
    static async getAll(request, reply) {
        try {
            // log da requisição usando o logger do request
            request.log.info({ url: request.url, method: request.method }, "Nova requisição GET /users");
            const users = await User.findAll();
            return reply.status(200).send(users);
        } catch (err) {
            request.log.error(err); // opcional log do erro
            return reply.status(500).send({ message: "Error listing users." });
        }
    }

    static async getByid(request, reply) {
        try {
            const { id } = request.params;
            const user = await User.findByPk(id);

            if (!user) {
                return reply.status(404).send({ message: "User not found." });
            }

            return reply.status(200).send(user)
        } catch (err) {
            request.log.error(err);
            return reply.status(500).send({ message: "Error listing user." });
        }
    }

    static async create(request, reply) {
        try {
            const { name, password } = request.body;
            const user = await User.create({
                name,
                password
            })
            return reply.status(201).send(user);
        } catch (err) {
            request.log.error(err);
            return reply.status(500).send({ message: "Error creating user." });
        }
    }

    static async update(request, reply) {
        try {
            const { id } = request.params;
            const { name, password } = request.body;

            const user = await User.findByPk(id);

            if (!user) {
                return reply.status(404).send({ message: "User not found." });
            }

            await user.update({ name, password })
            return reply.status(200).send({ user });
        } catch (err) {
            request.log.error(err);
            return reply.status(500).send({ message: "Error updated user." });
        }
    }

    static async delete(request, reply) {
        try {
            const { id } = request.params;
            const user = await User.findByPk(id);

            if (!user) {
                return reply.status(404).send({ message: "User not found." });
            }

            await user.destroy();
            return reply.status(200).send({ message: "User deleted with sucess!!!" })
        } catch (err) {
            request.log.error(err);
            return reply.status(500).send({ message: "Error deleted user." })
        }
    }

}
