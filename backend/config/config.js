import dotenv from "dotenv"

dotenv.config()

if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing")
}
if (!process.env.JWT_SECRETS) {
    throw new Error("JWT_SECRETS is missing")
}
if (!process.env.IMAGEKIT_PUBLIC_KEY) {
    throw new Error("IMAGEKIT_PUBLIC_KEY is missing")
}
if (!process.env.IMAGEKIT_PRIVATE_KEY) {
    throw new Error("IMAGEKIT_PRIVATE_KEY is missing")
}
if (!process.env.IMAGEKIT_URI_ENDPOINT) {
    throw new Error("IMAGEKIT_URI_ENDPOINT is missing")
}
const config = {
    MONGO_URI: process.env.MONGO_URI,
    JWT_SECRETS: process.env.JWT_SECRETS,
    IMAGEKIT_PUBLIC_KEY: process.env.IMAGEKIT_PUBLIC_KEY,
    IMAGEKIT_PRIVATE_KEY: process.env.IMAGEKIT_PRIVATE_KEY,
    IMAGEKIT_URI_ENDPOINT: process.env.IMAGEKIT_URI_ENDPOINT

}

export default config