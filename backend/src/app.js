import express from "express"

import cookieParser from "cookie-parser"
import helmet from "helmet"
import {authRouter,foodPartnerauthRouter} from "../routes/auth.router.js"
import foodRoutes from "../routes/food.router.js"

const app = express();

app.use(express.json())
app.use(cookieParser())
app.use(helmet())
app.use("/api/auth/user", authRouter);
app.use("/api/auth/foodPartner", foodPartnerauthRouter);
app.use("/api/food",foodRoutes)
export default app