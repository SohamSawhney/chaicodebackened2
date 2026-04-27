import { Router } from "express";
import * as controller from "./auth.controller.js"
import { authenticate } from "./auth.middleware.js";

import  RegisterDto from "./dto/register.dto.js"
import validate from '../../common/middleware/validate.middleware.js'
import LoginDto from "./dto/login.dto.js";

const router=Router();






router.post('/register',validate(RegisterDto),controller.register)  // user  request sent to controller




router.post("/login",validate(LoginDto),controller.login)
router.post("/logout",authenticate,controller.logout)



router.get("/me",authenticate,controller.getMe);   // in authenticate refrence is pased  when user need it get executed 




router.get("/verify-email/:token",controller.getMe);




export default router;
