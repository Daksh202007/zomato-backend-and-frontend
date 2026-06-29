import connectDB from "./config/db.js"
import app from "./src/app.js"
const PORT = process.env.PORT || 3000 // server port




connectDB()

//server start
app.listen(PORT,()=>{
    console.log("server start PORT is "+PORT)
})