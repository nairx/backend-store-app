import express from "express"
import userRouter from "./routes/userRoutes.js"
import productRouter from "./routes/productRoutes.js"


const app = express()

app.use(express.json())

app.use(express.static("public"))


app.use("/", productRouter)
app.use("/users", userRouter)


export default app