const mongoose = requie('mongoose');

const connectDB = async() => {
await mongoose.connect(
    "your-connection string"
)}

module.exports = connectDB;  