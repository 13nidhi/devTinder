const express = require('express');
const connectDB = require("./config/database");

const app = express();

app.post("/signup", (req, res) => {
    
})
// app.use("/",(req, res)=> {
//     res.send('Hello from the server!')
// })

// app.get("/user",(req, res)=> {
//     res.send({firstName: 'Nidhi', lastName: 'Patwa'})
// })

// app.use("/hello",(req, res)=> {
//     res.send('Hello hello!')
// })

// app.use("/test",(req, res)=> {
//     res.send('test test test!')
// })

connectDB()
.then(()=> {
    console.log('Database connection established');
    app.listen(7777, ()=> {
    console.log("Server started on port 7777....")
});
})
.catch(err => {
    console.error("Database connection failed...");
})

