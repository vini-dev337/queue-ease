import express from "express";
import { getMe, loginUser,  logOutUser, registerUser } from "../controllers/auth.controller.js";
import validateUser from "../middlewares/validateUser.js";
import validateLogin from "../middlewares/validateLogin.js";
import verifyToken from "../middlewares/verifyToken.js";

const router = express.Router();

router.post("/login",validateLogin,loginUser);
router.post("/register",validateUser,registerUser);
router.post("/logout",logOutUser);
router.get("/me",verifyToken,getMe);

export default router;