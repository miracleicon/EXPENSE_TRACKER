import mongoose from "mongoose";

export const connectDB = async (req, res) => {
   // const db = mongoose.connect('mongodb+srv://vloggertrain:<db_password>@cluster0.vhrhzuk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')

    const {connection} = await mongoose.connect('mongodb+srv://vloggertrain:<db_password>@cluster0.vhrhzuk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')

    console.log(`MongoDB Connected to ${connection.host}`);

}