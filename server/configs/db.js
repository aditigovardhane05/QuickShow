import mongoose from "mongoose"
import dns from 'node:dns'

const connectDb = async () => {
    try {
        dns.setServers(['8.8.8.8', '8.8.4.4'])

        await mongoose.connect(`${process.env.MONGODB_URI}/quickShow`)

        console.log("Database connected successfully")

    } catch (error) {
        console.log("Database connection failed:", error.message)
        throw error
    }
}

export default connectDb