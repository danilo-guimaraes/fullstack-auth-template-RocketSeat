import { Router } from "express"
import { ProductsController } from "@/controllers/products-controller"
import { ensureAuthenticated } from "@/middlewares/ensureAuthenticated";
import { verifyUserAutorization } from "@/middlewares/verifyUserAuthorization";
const productsRoutes = Router()
const productsController = new ProductsController()
// Aplica autorizacao em todas rotas
// productsRoutes.use(verifyUserAutorization(["sale", "admin"]))
productsRoutes.get("/", productsController.index)
productsRoutes.post(
    "/",
    ensureAuthenticated,
    verifyUserAutorization(["sale", "admin"]),
    productsController.create
)

export { productsRoutes }
