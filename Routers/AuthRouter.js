import express from "express";
import {register, login} from "../Controllers/AuthController.js";


const router = express.Router();

//=====================================
//authroute
//===================================
router.post("/register",register);

//login


router.post("/login",login);


export default router;