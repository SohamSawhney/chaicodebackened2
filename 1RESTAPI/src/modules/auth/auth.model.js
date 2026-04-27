import mongoose from 'mongoose';
import bcrypt  from "bcryptjs";
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        minLength:2,
        maxLength:50,
        required:[true,"Name is Required"]

    },

        email:{
        type:String,
        trim:true,
        
       
        required:[true,"email is Required"],
        unique:true,
        lowercase:true

    },
    password:{
        type:String,
        required:[true,"Password is required"],
        select:false,
        minlength:8
    },
    role:{
        type:String,
        enum:["customer","seller","admin"],
        default:"customer"
    },

    isVerified:{
        type:Boolean,
        default:false
    },
    verificationToken:{
        type:String,
        select:false                             //select false means it will not return

    },
    refreshToken:{
        type:String,
        select:false
    },
    resetPasswordToken:{
        type:String,
        select:false
    },
    resetPasswordExpires:{
        type:Date,
        select:false
    }

},{timestamps:true})


userSchema.pre('save',async function(){
    if(!this.isModified("password")) return 

        this.password=await bcrypt.hash(this.password,10);  //10 number of rounds
       

        // encryption of pasword 




});

userSchema.methods.comparePassword=async function(clearTextPassword){
    return await bcrypt.compare(clearTextPassword,this.password);
}




export default mongoose.model("User",userSchema)
