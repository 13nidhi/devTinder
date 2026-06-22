const mongoose = require('mongoose');

const connectDB = async() => {
await mongoose.connect(
    "mongodb+srv://xyz.com"
)}

// connectDB().then(()=> {
//     console.log("Database connected successfully");
// }).catch((err) => {
//     console.error("Error connecting to database:", err);
// });

module.exports = connectDB;  
