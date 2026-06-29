import config from "./config.js"
import mongoose from "mongoose"
import dns from "dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);



function connectDB(){
    mongoose.connect(config.MONGO_URI)
    .then(()=>{
        console.log("MongoDB connected")
    })
    .catch((err)=>{
        console.log("mongoDB connection error",err)
    })
}

export default connectDB