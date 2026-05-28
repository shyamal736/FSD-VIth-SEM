


// // mongodb+srv://shyamal455023_db_user:EOwkZL4cCBr16qs0@cluster0.wtrgiay.mongodb.net/?appName=Cluster0



// import { MongoClient } from "mongodb";
// // const MONGO_URI = "mongodb+srv://shyamal455023_db_user:EOwkZL4cCBr16qs0@cluster0.wtrgiay.mongodb.net/?appName=Cluster0
// // ";
// const DB_NAME = "users";

// const client = new MongoClient(MONGO_URI);
// const dbConnect = async () => {
//     try {
//         await client.connect();
//         console.log("MongoDB is connected successfully.");
//         return  client.db(DB_NAME);
//     } catch (error) {
//         console.log("DB connection Error", error.message);
//     }
// }
// export default dbConnect;
// dbConnect();


import dbConnect from "../index.js"
const insertMany = async () => {
    try {
        const db = await dbConnect();
        const userLoginCollection = db.collection("login");
        const user = [{
            name: "abc2",
            email: "abc2@gmail.com",
            password: "12145678"
        },
        {
            name: "abc3",
            email: "abc3@gmail.com",
            password: "12145678"
        },
        {
            name: "abc4",
            email: "abc4@gmail.com",
            password: "12145678"
        }]
        const users = await userLoginCollection.insertMany(user);
        console.log("Users has been inserted successfully", users.insertedIds);
    } catch (error) {
        console.log("Insertion Error", error.message);
    }
}
insertMany();

const insertOne = async () => {
    try {
        const db = await dbConnect();
        const userLoginCollection = db.collection("login");
        const user = await userLoginCollection
            .insertOne({ name: "abc", email: "abc@gmail.com", password: "12345", gender: "F" });
        console.log("User is created successfully: ", user.insertedId);
    } catch (error) {
        console.log("Insertion Error", error.message);
    }
}
// insertOne();