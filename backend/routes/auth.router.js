import { Router } from "express";
import * as authController from "../controller/auth.controller.js"

const authRouter = Router()
const foodPartnerauthRouter = Router()
//user auth
authRouter.post("/register", authController.registerUser);
authRouter.post("/login", authController.loginUser);
authRouter.get("/refresh-token", authController.refreshTokenUser);
authRouter.get("/getMe", authController.getMeUser);
authRouter.get("/logout", authController.logoutUser);



// foodpartner auth
foodPartnerauthRouter.post("/register", authController.registerFoodPartner);
foodPartnerauthRouter.post("/login", authController.loginFoodPartner);
foodPartnerauthRouter.get("/refresh-token", authController.refreshTokenFoodPartner);
foodPartnerauthRouter.get("/getMe", authController.getMeFoodPartner);
foodPartnerauthRouter.get("/logout", authController.logoutFoodPartner);

export {authRouter,foodPartnerauthRouter} 