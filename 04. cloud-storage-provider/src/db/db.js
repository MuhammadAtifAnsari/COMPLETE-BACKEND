import mongoose from "mongoose";
import 'dotenv/config';


let connectDB = async () => {
    try {

        if(!process.env.MONGODB_URI) {
            console.log('error in fetching MONGODB_URI');
            return; 
        }
        
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('mongodb_connect successfully!');

    } catch (error) {
        console.log(error);
        console.log('error in connecting to db');
    }
}

export default connectDB;