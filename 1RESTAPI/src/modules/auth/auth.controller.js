
import *  as authService from './auth.service.js'
import ApiResponse from "../../common/utils/api-response.js"
const register=async(req,res)=>{
//something

const user=await  authService.register(req.body)   
ApiResponse.created(res,"Registration success",user)
}


const login=async(req,res)=>{
    const {user,accessToken,refreshToken}=await authService.login(req.body)

    res.cookie("refreshToken",refreshToken,{
        httpOnly:true,
        secure:true,
        maxAge:7*24*24*60*60*1000,// 7 days 
    });

    ApiResponse.ok(res,"login successful",{user,accessToken})
};






const logout=async(req,res)=>{
       await  authService.logout(req.user.id);

       res.clearCookie("refreshToken");
       ApiResponse.ok(res,"Logout success");
};
const getMe=async(req,res)=>{
   const user= await authService.getMe(req.user.id)

   ApiResponse.ok(res,"user profile",user)
}

export {register,login,logout,getMe};







//  call service required 
//  data will come and go 




// if an async function throws an error express automatically  catches it and send to middleware 
//that means  no need of try catch 