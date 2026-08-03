import userModel from "../models/userModel.js"
import * as userService from "../services/userServices.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

const SECRET = process.env.SECRET

const showUsers = async (req, res) => {
    const users = await userService.showUsers()
    res.render("users/list", { users })
}

const register = async (req, res) => {
    try {
        const user = await userService.createUser(req.body)
        res.status(201).json({
            success: true,
            message: "User Created Successfully",
            user: user,
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }



    // res.redirect("/users/login")


}


const login = async (req, res) => {
    try {
        const { email, password } = req.body
        const found = await userModel.findOne({ email })
        if (found) {
            const chkPwd = await bcrypt.compare(password, found.password)
            if (chkPwd) {
                const user = {
                    id:found._id,
                    name: found.name,
                    email: found.email,
                    role: found.role
                }
                const token = await jwt.sign(user, SECRET, { expiresIn: "1h" })
                res.status(200).json({
                    success: true,
                    message: "Successfull Login",
                    user: { ...user, token }
                })
            }
            else {
                res.status(403), json({
                    success: false,
                    message: "Invalid Password"
                })
            }
        }
        else {
            res.status(403), json({
                success: false,
                message: "Invalid User"
            })
        }
    }
    catch (err) {
        console.log(err)
        res.status(500).json({
            success: false,
            message: "Something went wrong"
        })
    }

}

const logout = (req, res) => {
    req.session.destroy()
    res.locals.user = null
    res.redirect("/users/login")
}

const deleteUser = async (req, res) => {
    const id = req.params.id
    const user = await userService.deleteUser(id)
    res.redirect("/users")
}

const createUser = async (req, res) => {
    const user = await userService.createUser(req.body)
    res.redirect("/users")
}

const getUser = async (req, res) => {
    const id = req.params.id
    const user = await userService.getUser(id)
    res.render("users/edit", { user })
}

const saveUser = async (req, res) => {
    const id = req.params.id
    const user = await userService.saveUser(id, req.body)
    res.redirect("/users")
}

export { login, register, logout, showUsers, deleteUser, createUser, getUser, saveUser }
