import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRoutes from "./routes/user.routes.js";
import productRoutes  from "./routes/product.routes.js"
import dotenv from "dotenv"

const app = express();

app.set("port", (process.env.PORT) || 8000);
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

// app.use("/api/v1/users", userRoutes);
app.use("/", userRoutes);
app.use("/",productRoutes)

app.get("/home", (req, res) => {
    res.send("home route");
});

dotenv.config({path: "./.env"});

const MONGO_URL = process.env.MONGO_URL;

const start = async () => {

    try {
        const connectionDb = await mongoose.connect(MONGO_URL);
        console.log("Connected to MongoDB");

        app.listen(app.get("port"), () => {
            console.log(`Server listening on port ${app.get("port")}`);
        });

    } catch (error) {
        console.error("Failed to connect to MongoDB:", error);
    }

};

start();