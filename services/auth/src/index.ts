import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import dns from "dns";
import authRoutes from "./routes/auth.js";

dns.setServers(["1.1.1.1","8.8.8.8"]);

dotenv.config();

const app = express();
app.use(express.json());
app.use("/api/auth",authRoutes    );
const PORT = process.env.PORT || 5000;

app.listen(PORT,() =>{
    console.log(`auth service is running on port ${PORT}`);
    connectDB();
});