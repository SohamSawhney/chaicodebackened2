import crypto from "crypto"
import User from './auth.model.js'
import ApiError from "../../common/utils/api-error.js"
 import { sendVerificationEmail } from "../../common/config/email.js"
import {generateAccessToken,
    generateRefreshToken,
     generateResetToken,
     verifyRefreshToken} from "../../common/utils/jwt.utils.js"


      const hashToken=(token)=>crypto.createHash("sha256").update(token).digest("hex")


const register =async({name,email,password,role})=>{
const existing=await User.findOne({email})
if (existing) throw ApiError.conflict("Email already conflict exists")

    


    const {rawToken,hashedToken}=generateResetToken()

    //database ->encrypted 
    //random string to validate 

    const user=await User.create({
        name,
        email,
        password,   // password hashed 
        role,
        verificationToken:hashedToken
    })

    //hashed token will go to db 
    //raw will be mailed to user

    //send an email to user with token raw token
    try{
        await sendVerificationEmail(email,rawToken)
    }
    catch(error){
        console.log(error)
    }


    //hash token will go to db 


    const userObj=user.toObject()
    delete userObj.password
    delete userObj.verificationToken
return userObj;
}

const login=async({email,password})=>{
    // take email and find user in DB 
    //then check password is correct
    //check if verified or  not 


  const user= await User.findOne({email}).select("+password")

  if(!user) throw ApiError.unauthorized("Invalid  Email or password ")   //  can overwrite 


  // somehow i will check password 

  const isMatch=await user.comparePassword(password);

    if(!isMatch) throw ApiError.unauthorized("Invalid password or password");

  


  if(!user.isVerified){
    throw ApiError.forbidden("Please verify  your email before logging ")


  }

  const accessToken=generateAccessToken({id:user._id,role:user.role})

  const refreshToken=generateRefreshToken({id:user._id})




  user.refreshToken=hashToken(refreshToken)    //copy  mongoose

  await user.save({validateBeforeSave:false})     //save in other continent 



  const userObj=user.toObject()    //delete from object 
  delete userObj.password
  delete userObj.refreshToken
   //await used as database is in other continent 

   return {user:userObj,accessToken,refreshToken}

};


//access token expires  renew access token
const refresh=async (token)=>{
    if(!token) throw ApiError.unauthorized("Refresh token missing")
      const decoded=  verifyRefreshToken(token)  

   const user=await  User.findById(decoded.id).select("+refreshToken")   // database in other continent 

   if(!user)  throw ApiError.unauthorized("user not found")


    if(user.refreshToken!==hashToken(token)) {
        throw ApiError.unauthorized("Invalid refresh token")
    }   //hashed token in db

    const accessToken=generateAccessToken({id:user._id,role:user.role})


    return {accessToken}
};


//refresh token remove on logout  
const logout=async(userId)=>{
    // const user=await  User.findById(userId);
    // if(!user)  throw ApiError.unauthorized("user not found");

    // user.refreshToken=undefined;
    // await User.save({validateBeforeSave:false});
    



    // user.refreshToken=undefined;



    await User.findByIdAndUpdate(userId,{refreshToken:null})
}


const forgotPassword=async(email)=>{
   const user= await User.findOne({email})
    if(!user) throw ApiError.notfound("No account with that email");
    const {rawToken,hashedToken}=generateResetToken()
    user.resetPasswordToken=hashedToken   //database hashed token 
    user.resetPasswordExpires=Date.now()+15*60*1000


    await user.save();

    return {resetToken:rawToken}
}

const verifyEmail=async(token)=>{
    const hashedToken=hashToken(token);
   const user= await User.findOne({verificationToken:hashedToken}).select("+verificationToken")

   if(!user) throw ApiError.notfound("Invalid or expired verification token")

// if user not found 
   user.isVerified=true;
   user.verificationToken=undefined

   await user.save()
   return user;
}

const getMe=async(userId)=>{
    const user=await User.findById(userId)

    if(!user) throw ApiError.notfound("User not found");
    return user;
}


export{register,login,refresh,logout,forgotPassword,getMe,verifyEmail};
