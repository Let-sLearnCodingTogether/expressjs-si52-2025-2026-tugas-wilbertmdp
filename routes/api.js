import express from "express"
import * as LinkFavController from "../controller/LinkFavController.js"
import * as AuthController from "../controller/AuthController.js"
import * as ProfileController from "../controller/ProfileController.js"
import { protect } from "../middleware/authMiddleware.js"


const api = express.Router()

api.post("/register", AuthController.register)
api.post("/login", AuthController.login)

api.get('/me', protect,ProfileController.privateProfile)

api.get("/Link", LinkFavController.ShowLink)
api.post("/Link", LinkFavController.createLink)
api.put("/Link/:id", LinkFavController.updateLink)
api.delete("/LInk/:id", LinkFavController.deleteLink)

export default api