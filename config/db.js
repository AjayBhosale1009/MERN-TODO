const mongoose = require('mongoose')
const colors = require('colors')

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL_LOCAL)
        console.log(`Connected to MongoDB ${mongoose.connection.host}`.bgGreen)
    }
    catch (error) {
        console.log(`MongoDB error ${error}`)
    }
}


module.exports = connectDB