import fastify from "fastify";
import userRoutes from "./routes/user.js";
import livroRoutes from './routes/book.js'

const app = fastify({
    logger: {
        transport: {
            target: 'pino-pretty'
        }
    }
});

app.get('/', (request, reply) => {
    // fastify understand JSONS!!!
    return reply.status(200).send({ message: "Hello World!!!" });
})

await userRoutes(app);
await livroRoutes(app);

export default app;