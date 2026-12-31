// // root file of backend on which we will create a server via express and run it
import cors from "cors"
import express from "express";
import dotenv from "dotenv"
import mongoose from "mongoose";
import noteRoutes from "./routes/note.route.js"
dotenv.config()
const app = express();
app.get("/", (req, res) => {
    res.send("Hello from server made by me");
});
const port = process.env.PORT || 4002

//database connection
try {
    mongoose.connect(process.env.MONGO_URL)
    console.log("connected to database")
} catch (error) {
    console.log("Error connection to MongoDB" , error)
}

//Routing middlewares
app.use(express.json())
app.use(cors({
    origin:"https://notes-app-i5r8.vercel.app/",
    credentials:true
}))
app.use("/api/v1/noteapp" , noteRoutes)


app.listen(port , ()=>{
    console.log(`Server is running on the port ${port}`)
})