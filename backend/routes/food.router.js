import express from "express"
import * as foodController from "../controller/food.controller.js"
import * as authMiddleware from "../middleware/auth.middleware.js"
import multer from "multer"

const upload = multer({
    storage: multer.memoryStorage(),
})
const router = express.Router()

router.post("/", authMiddleware.authFoodPartnerMiddleware,
    upload.single("videos"), foodController.createFood)

router.get("/", authMiddleware.authUserMiddleware, foodController.getFoodItems)
export default router
