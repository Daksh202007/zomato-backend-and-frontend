import crypto from "node:crypto"
import userModel from "../model/user.model.js"

import bcrypt from "bcryptjs"
import config from "../config/config.js"
import jwt from "jsonwebtoken"
import sessionModel from "../model/user.session.model.js"
import foodPartnerModel from "../model/foodPartner.model.js"
import foodPartnerSessionModel from "../model/foodPartner.session.model.js"




export async function registerUser(req, res) {

  const { username, email, password } = req.body 

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "Username, email and password are required"
    })
  }
  
  const isAlreadyUser = await userModel.findOne({
    $or:
    [
        {username},
        {email}
    ]
  })
  
  if(isAlreadyUser){
    return res.status(400).json({
        message:"username and email is already existed"
    })
  }

  const passwordHash =  await bcrypt.hash(password,12)

  const user = await userModel.create({
    username,
    email,
    password: passwordHash
  })

 

  res.status(201).json({
    message:"success",
    user:{
        username: user.username,
        email: user.email

    }
  })
}

export async function loginUser(req,res){
 const { email, password } = req.body 

 if (!email || !password) {
    return res.status(400).json({
        message: "Email and password are required"
    })
  }
   
 const user = await userModel.findOne({ email })
 if(!user){
   return res.status(400).json({
        message:"Email and password are invalid"
    })
 }
 const isPasswordValid = await bcrypt.compare(password, user.password)

if(!isPasswordValid){
   return res.status(400).json({
        message:"password and email is invaild"
    })
}

const refreshToken= jwt.sign({
    id: user._id,
}, config.JWT_SECRETS,{
    expiresIn: "7d"
})

const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')

const session = await sessionModel.create({
    user: user._id,
    refreshTokenHash,
    ip:req.ip,
    userAgent: req.headers["user-agent"]
})

const accessToken = jwt.sign({
    id:user._id
},config.JWT_SECRETS,{
    expiresIn:"15m"
})
res.cookie("refreshToken", refreshToken,{
    httpOnly: true,
    secure: true,
    sameSite: true,
    maxAge: 7 * 24 * 60 * 60 * 1000
})

res.status(200).json({
    message: "user logged in successfully",
    user: {
        username: user.username,
        email: user.email
    },
    accessToken
})
}

export async function getMeUser(req,res){
    const token = req.headers.authorization?.split(" ")[1];

      if(!token){
        return res.status(400).json({
        message:" token not found"
    })
    }

    const decoded = jwt.verify(token, config.JWT_SECRETS)

    const user = await userModel.findById(decoded.id)

    res.status(200).json({
        message: "user fetched successfuly",
        user: {
            username: user.username,
            email: user.email
        }
    })

}

export async function refreshTokenUser(req,res){
    const refreshToken = req.cookies.refreshToken
        if(!refreshToken){
        return res.status(400).json({
        message:"Refresh token not found"
    })
}
    const decoded = jwt.verify(refreshToken,config.JWT_SECRETS)

    const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')


    const session = await sessionModel.findOne({refreshTokenHash,revoked:false})
    if(!session){
        return res.status(400).json({
        message:"session token not found"
    })

}
    const accessToken = jwt.sign({
        id: decoded.id
    },config.JWT_SECRETS,{
        expiresIn: "15m"
    })

    const newRefreshToken = jwt.sign({
        id: decoded.id
    },config.JWT_SECRETS,{
        expiresIn: "7d"
    })

    const newRefreshTokenHash = crypto.createHash('sha256').update(newRefreshToken).digest('hex')

    session.refreshTokenHash = newRefreshTokenHash
    await session.save();

    res.cookie("refreshToken",newRefreshToken,{
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge:7*24*60*60*1000
    })
    res.status(200).json({
        message: "Acess token refreshed successfully",
        accessToken
    })
 }  

export async function logoutUser(req,res){ 
    const refreshToken = req.cookies.refreshToken;
    if(!refreshToken){
        return res.status(400).json({
        message:"Refresh token not found"
    })
    }
    const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
    
    const session = await sessionModel.findOne({refreshTokenHash,revoked:false})
    if(!session){
        return res.status(400).json({
        message:"Invalid refresh token"
    })
    }
    session.revoked = true
  
    await session.save()

    res.clearCookie("refreshToken")
    return res.status(200).json({ message: "Logged out successfully" })
}


export async function registerFoodPartner(req, res) {

  const { username, email, password } = req.body 

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "Username, email and password are required"
    })
  }
  
  const isAlreadyUser = await foodPartnerModel.findOne({
    $or:
    [
        {username},
        {email}
    ]
  })
  
  if(isAlreadyUser){
    return res.status(400).json({
        message:"username and email is already existed"
    })
  }

  const passwordHash =  await bcrypt.hash(password,12)

  const foodPartner = await foodPartnerModel.create({
    username,
    email,
    password: passwordHash
  })

 

  res.status(201).json({
    message:"success",
    foodPartner:{
        username: foodPartner.username,
        email: foodPartner.email

    }
  })
}

export async function loginFoodPartner(req,res){
 const { email, password } = req.body 

 if (!email || !password) {
    return res.status(400).json({
        message: "Email and password are required"
    })
  }
   
 const foodPartner = await foodPartnerModel.findOne({ email })
 if(!foodPartner){
   return res.status(400).json({
        message:"Email and password are invalid"
    })
 }
 const isPasswordValid = await bcrypt.compare(password, foodPartner.password)

if(!isPasswordValid){
   return res.status(400).json({
        message:"password and email is invaild"
    })
}

const refreshToken= jwt.sign({
    id: foodPartner._id,
}, config.JWT_SECRETS,{
    expiresIn: "7d"
})

const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')

const session = await foodPartnerSessionModel.create({
    user: foodPartner._id,
    refreshTokenHash,
    ip:req.ip,
    userAgent: req.headers["user-agent"]
})

const accessToken = jwt.sign({
    id:foodPartner._id
},config.JWT_SECRETS,{
    expiresIn:"15m"
})
res.cookie("refreshToken", refreshToken,{
    httpOnly: true,
    secure: true,
    sameSite: true,
    maxAge: 7 * 24 * 60 * 60 * 1000
})

res.status(200).json({
    message: "user logged in successfully",
    foodPartner: {
        username: foodPartner.username,
        email: foodPartner.email
    },
    accessToken
})
}

export async function getMeFoodPartner(req,res){
    const token = req.headers.authorization?.split(" ")[1];

      if(!token){
        return res.status(400).json({
        message:" token not found"
    })
    }

    const decoded = jwt.verify(token, config.JWT_SECRETS)

    const foodPartner = await foodPartnerModel.findById(decoded.id)

    res.status(200).json({
        message: "foodPartner fetched successfuly",
        foodPartner: {
            username: foodPartner.username,
            email: foodPartner.email
        }
    })

}

export async function refreshTokenFoodPartner(req,res){
    const refreshToken = req.cookies.refreshToken
        if(!refreshToken){
        return res.status(400).json({
        message:"Refresh token not found"
    })
}
    const decoded = jwt.verify(refreshToken,config.JWT_SECRETS)

    const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')


    const session = await foodPartnerSessionModel.findOne({refreshTokenHash,revoked:false})
    if(!session){
        return res.status(400).json({
        message:"session token not found"
    })

}
    const accessToken = jwt.sign({
        id: decoded.id
    },config.JWT_SECRETS,{
        expiresIn: "15m"
    })

    const newRefreshToken = jwt.sign({
        id: decoded.id
    },config.JWT_SECRETS,{
        expiresIn: "7d"
    })

    const newRefreshTokenHash = crypto.createHash('sha256').update(newRefreshToken).digest('hex')

    session.refreshTokenHash = newRefreshTokenHash
    await session.save();

    res.cookie("refreshToken",newRefreshToken,{
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge:7*24*60*60*1000
    })
    res.status(200).json({
        message: "Acess token refreshed successfully",
        accessToken
    })
 }  

export async function logoutFoodPartner(req,res){ 
    const refreshToken = req.cookies.refreshToken;
    if(!refreshToken){
        return res.status(400).json({
        message:"Refresh token not found"
    })
    }
    const refreshTokenHash = crypto.createHash('sha256').update(refreshToken).digest('hex')
    
    const session = await foodPartnerSessionModel.findOne({refreshTokenHash,revoked:false})
    if(!session){
        return res.status(400).json({
        message:"Invalid refresh token"
    })
    }
    session.revoked = true
    session.expireAt= Date().now
  
    await session.save()

    res.clearCookie("refreshToken")
    return res.status(200).json({ message: "Logged out successfully" })
}