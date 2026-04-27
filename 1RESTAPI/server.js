import "dotenv/config"
import  app from "./src/app.js"
import connectDB from "./src/common/config/db.js"
const PORT=process.env.PORT||5000

const start=async()=>{
    //connect to databaser 

    await connectDB()
    app.listen(PORT,()=>{
        console.log(`server running at ${PORT}   in ${
            process.env.NODE_ENV }  mode`)
    })

}


start().catch((err)=>{
    console.error("Failed to start server")
    console.error(err)

    process.exit(1)    // stop application gracefully
})

