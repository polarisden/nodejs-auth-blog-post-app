import { Router } from "express";
import { db } from "../utils/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const authRouter = Router();


// 🐨 Todo: Exercise #1
// ให้สร้าง API เพื่อเอาไว้ Register ตัว User แล้วเก็บข้อมูลไว้ใน Database ตามตารางที่ออกแบบไว้
const register = async (req, res) => {
    const salt = await bcrypt.genSalt(10);
    const user = {
        username: req.body.username,
        password: req.body.password,
        firstName: req.body.firstName,
        lastName: req.body.lastName
    }

    user.password = await bcrypt.hash(user.password, salt);
    const collection = db.collection("users");
    await collection.insertOne(user)

    return res.json({
        message: "User has been created successfully"
    })
}
// 🐨 Todo: Exercise #3
// ให้สร้าง API เพื่อเอาไว้ Login ตัว User ตามตารางที่ออกแบบไว้
const login = async (req, res) => {
    const collection = db.collection("users");
    const user = await collection.findOne({ username: req.body.username });
    if (!user) {
        return res.status(401).json({
            message: "Invalid username or password"
        })
    }
    const isPasswordValid = await bcrypt.compare(req.body.password, user.password);
    if (!isPasswordValid) {
        return res.status(401).json({
            message: "Invalid username or password"
        })
    }
    const token = jwt.sign({ id: user._id, firstName: user.firstName, lastName: user.lastName }, process.env.SECRET_KEY);
    return res.json({
        message: "Login successful",
        token: token
    })
}

authRouter.post("/register", register);
authRouter.post("/login", login);
export default authRouter;
