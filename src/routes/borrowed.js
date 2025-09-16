import BorrowedController from "../controllers/BorrowedController.js";

export default async function borrodedRoutes(app){
    app.get('/borroweds', BorrowedController.getAll);
    app.post('/borroweds', BorrowedController.borrowedBook);
    app.patch('/borroweds/:id', BorrowedController.returnBook);
}           