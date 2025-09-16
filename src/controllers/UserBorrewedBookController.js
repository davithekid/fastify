import UserBorrewedBook from "../model/UserBorrewedBook.js";

export default class UserBorrewedBookController {
     static async getAll(request, reply) {
            try {
           
                const total_berroweds = await UserBorrewedBook.findAll();
                return reply.status(200).send(total_berroweds);
            } catch (err) {
                request.log.error(err); // opcional log do erro
                return reply.status(500).send({ message: "Error listing total berroweds." });
            }
        }
    
        static async getByid(request, reply) {
            try {
                const { id } = request.params;
                const berroweds = await UserBorrewedBook.findByPk(id);
    
                if (!berroweds) {
                    return reply.status(404).send({ message: "User not found." });
                }
    
                return reply.status(200).send(berroweds)
            } catch (err) {
                request.log.error(err);
                return reply.status(500).send({ message: "Error listing berroweds." });
            }
        }
}