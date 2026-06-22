const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");

 app.post("/signup", async(req, res) => {
    const user = new User({
        firstName: "Nidhi",
        lastName: "Patwa",
        emailId: "nidhi.patwa@example.com",
        password: "password123",
        age: 30,
        gender: "Female"   
    })

    await user.save()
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
    console.error("Database connection failed...", err);

})

