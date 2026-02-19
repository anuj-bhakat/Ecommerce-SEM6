import express from "express";
import { register,login, trylogin, tryregister, profile, logout } from "../controllers/authController.js";
import { isAuth } from "../middlewares/auth.js";
import passport from "passport";
import User from "../models/userModel.js";

const router=express.Router();

router.get("/trylogin",trylogin);
router.get("/tryregister",tryregister);
router.get("/profile",isAuth, profile);
router.post("/register",register);
router.post("/login",login);
router.get("/logout",logout);

export default router;