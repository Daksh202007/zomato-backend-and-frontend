import foodPartnerModel from "../model/foodPartner.model.js";
import userModel from "../model/user.model.js";
import jwt from "jsonwebtoken";
import config from "../config/config.js";


export async function authFoodPartnerMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(400).json({
      message: "Please login first"
    })
  }
  try {
    const decoded = jwt.verify(token, config.JWT_SECRETS)
    const foodPartner = await foodPartnerModel.findById(decoded.id);
    req.foodPartner = foodPartner
    next()

  } catch (err) {
    console.error("Auth Food Partner Middleware Error:", err)
    return res.status(401).json({
      message: "Invalid token"
    })
  }



}


export async function authUserMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "please login first"
    })
  }
  try {
    const decoded = jwt.verify(token, config.JWT_SECRETS)
    const user = await userModel.findById(decoded.id)
    req.user = user;
    next()


  } catch (err) {
    console.error("Auth User Middleware Error:", err)
    return res.status(401).json({
      message: "Invalid token"
    })
  }

}