import mongoose from "mongoose"

const foodPartnerSessionSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "foodPartners",
        required: [true,"user is required"]
    },
    refreshTokenHash:{
        type: String,
        required: [true, "Refresh token hash is required"]
    },
    ip:{
        type: String,
        required: [true,"ip is required"]
    },
    userAgent:{
        type: String,
        required: [true, "user agent is required"]
    },
    revoked:{
        type:Boolean,
        default: false
    },
    expireAt: {
        type: Date,
        // Set default expiration to 7 days from creation
        default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    }
},
{
    timestamps:true
})


foodPartnerSessionSchema.index({ updatedAt: 1 }, { expireAfterSeconds: 604800 });

const foodPartnerSessionModel = mongoose.model('foodPartnerSessions',foodPartnerSessionSchema)

export default foodPartnerSessionModel