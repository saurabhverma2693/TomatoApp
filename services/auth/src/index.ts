import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import dns from "dns";

dns.setServers(["1.1.1.1","8.8.8.8"]);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.listen(PORT,() =>{
    console.log(`auth service is running on port ${PORT}`);
    connectDB();
});