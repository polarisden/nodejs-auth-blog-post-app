import { Router } from "express";
import bcrypt from "bcrypt";
import { db } from "../utils/db.js";
import jwt from "jsonwebtoken";

const authRouter = Router();

authRouter.post("/register", async (req, res) => {
  const user = {
    username: req.body.username,
    password: req.body.password,
    firstname: req.body.firstname,
    lastname: req.body.lastname,
  };

  const salt = await bcrypt.genSalt(10);
  user.password = await bcrypt.hash(user.password, salt);

  const collection = db.collection("users");
  await collection.insertOne(user);

  return res.json({
    message: "User has been created successfully",
  });
});

// 🐨 Todo: Exercise #3
// ให้สร้าง API เพื่อเอาไว้ Login ตัว User ตามตารางที่ออกแบบไว้
authRouter.post("/login", async (req, res) => {
  const user = await db.collection("users").findOne({
    username: req.body.username
  })

  if (!user) {
    console.log("user not found")
    return res.status(400).json({
      message: "Invalid username or password"
    })
  }

  const isValidPassword = await bcrypt.compare(req.body.password, user.password)

  if (!isValidPassword) {
    console.log("wrong")
    return res.status(401).json({
      message: "Invalid username or password"
    })
  }

  const token = jwt.sign(
    {
      userId: user._id,
      username: user.username,
    },
    process.env.SECRET_KEY,
    {
      expiresIn: "1h" 
    }
  );

  console.log("success")
  return res.json({
    message: "login successfully",
    token
  })

})



export default authRouter;
