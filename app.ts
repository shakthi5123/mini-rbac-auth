
// development import 
import express from 'express'
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"

// local imports 
import authRoutes from "./modules/auth/auth.routes";
import { globalErrorHandler } from "./middlewares/error.middleware";


const app = express()
app.use(express.json())
app.use(cors())
app.use(helmet())
app.use(morgan("dev"))

app.use("/api/v1/auth", authRoutes)
app.use(globalErrorHandler)

export default app


