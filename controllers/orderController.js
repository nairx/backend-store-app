import * as orderService from "../services/orderServices.js"
const createOrder = async (req, res) => {
    console.log(req.body)
    const order = await orderService.createOrder(req.body)
    res.status(201).json({
        success: true,
        order
    })
}
const myOrder = async (req, res) => {
    const id = req.params.id
    const myorder = await orderService.myOrder(id)
    res.status(200).json({
        success: true,
        order: myorder
    })
}

const orders = async (req, res) => {
    const orders = await orderService.orders()
    console.log(orders)
    res.render("orders/orders", { orders })
}

export { createOrder, myOrder, orders }