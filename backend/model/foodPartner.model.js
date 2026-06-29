import mongoose from "mongoose";

const foodPartnerSchema = new mongoose.Schema({
  username: {
    type: String,
    required:[true,"username is required"],
    unique:[true,"unquie is required"]
  },
  email:{
    type:String,
    required:[true,"email is required"],
    unique:[true,"unquie is required"]
  },
  password: {
    type:String,
    required:[true,"password is required"]
  }
},{timestamps:true})


const foodPartnerModel = mongoose.model("foodPartners", foodPartnerSchema);

export default foodPartnerModel