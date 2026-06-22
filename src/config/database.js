const mongoose = require('mongoose');

const connectDB = async() => {
await mongoose.connect(
    "mongodb+srv://nidhipatwa136:Password@namastenode.bodnkui.mongodb.net/devTinder"
)}

// connectDB().then(()=> {
//     console.log("Database connected successfully");
// }).catch((err) => {
//     console.error("Error connecting to database:", err);
// });

module.exports = connectDB;  