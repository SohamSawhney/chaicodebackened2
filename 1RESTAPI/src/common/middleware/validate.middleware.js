import ApiError from "../utils/api-error.js"

//  custom validator 
const validate=(Dtoclass)=>{
    return (req,res,next)=>{
       const {error,value}= Dtoclass.validate(req.body)

       if(error){
        throw ApiError.badRequest(errors.join(";"))
       }

       req.body=value;

       next()  // value passed through next validated data passed 
    }
}

export default validate