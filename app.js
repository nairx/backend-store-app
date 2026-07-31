import express from "express"
import userRouter from "./routes/userRoutes.js"
import productRouter from "./routes/productRoutes.js"
import cors from "cors"

const app = express()

app.use(cors())

app.use(express.json())

app.use(express.static("public"))


app.use("/", productRouter)
app.use("/users", userRouter)


export default app