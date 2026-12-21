import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI as string,{
            "dbName" : "Zomato_Clone1",
        });
        console.log("connected to MongoDB successfully.....");
    } catch (error) {
        console.log(error);
    }
};

export default connectDB;