import express from "express"
import userRouter from "./routes/userRoutes.js"
import productRouter from "./routes/productRoutes.js"
import orderRouter from "./routes/orderRoutes.js"
import cors from "cors"

const app = express()

app.use(cors())

app.use(express.json())

app.use(express.static("public"))


app.use("/", productRouter)
app.use("/users", userRouter)
app.use("/orders", orderRouter)

export default app