import UserBorrewedBookController from "../controllers/UserBorrewedBookController.js";

export default async function totalBerrowedRoutes(app){
    app.get('/total', UserBorrewedBookController.getAll)
    app.get('/total/:id', UserBorrewedBookController.getByid)
}