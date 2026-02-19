import express from "express";
import { register,login, trylogin, tryregister, profile, logout } from "../controllers/authController.js";
import passport from "passport";
import { isLoggedIn } from "../middlewares/auth.js";

const router=express.Router();

router.get("/trylogin",trylogin);
router.get("/tryregister",tryregister);
router.get("/profile",isLoggedIn, profile);
router.post("/register",register);
router.post("/login",login);
router.get("/logout",logout);

export default router;