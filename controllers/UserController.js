import User from "../model/User.js";

export class UserController {

    // list all users
    static async listar(request, reply) {
        try {
            const users = await User.findAll();
            return reply.status(200).send(users);
        } catch (err) {
            console.error(err);
            return reply.status(500).send({ message: "Error listing users." });
        }
    }

}
