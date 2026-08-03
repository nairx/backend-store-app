import orderModel from "../models/orderModel.js";

const createOrder = async (order) => {
    return await orderModel.create(order)
}

const myOrder = async (userId) => {
    const myorder = await orderModel.find({ user:userId }).populate("user")
    return await myorder
}

const orders = async () => {
    return await orderModel.find().populate("user")
}

export { createOrder, myOrder,orders }
