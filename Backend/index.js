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
// dynamic cors 
app.use(cors({
    origin: (origin, callback) => {
        if (!origin) {
            return callback(null, true);
        }

        const allowedOrigins = [
            /^http:\/\/localhost:5173$/,
            /^https:\/\/notes-app-[a-z0-9-]+\.vercel\.app$/
        ];

        const isAllowed = allowedOrigins.some(pattern =>
            pattern.test(origin)
        );

        if (isAllowed) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

app.use("/api/v1/noteapp" , noteRoutes)


app.listen(port , ()=>{
    console.log(`Server is running on the port ${port}`)
})