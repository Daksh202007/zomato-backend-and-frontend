import { toFile } from "@imagekit/nodejs"
import foodModel from "../model/food.model.js"
import storageService from "../service/storage.service.js"
import { v4 as uuid } from "uuid"

export async function createFood(req, res) {

    const { name,
        description,
    } = req.body

    if (!req.file) {
        return res.status(404).json({
            message: "file is not upload"
        })
    }
    const fileStream = await toFile(req.file.buffer, req.file.originalname)
    const fileUploadResult = await storageService.uploadFile(fileStream, uuid())

    const foodItem = await foodModel.create({
        name: name,
        description: description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id
    })
    res.status(201).json({
        message: "food created successfully",
        food: foodItem
    })

}

export async function getFoodItems(req, res) {
    const foodItems = await foodModel.find({})
    res.status(200).json({
        message: "Food items fetched successfully",
        foodItems
    })


}

