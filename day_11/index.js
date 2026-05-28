import { MongoClient } from "mongodb";
const MONGO_URI = "mongodb+srv://shyamal455023_db_user:EOwkZL4cCBr16qs0@cluster0.wtrgiay.mongodb.net/?appName=Cluster0";
const DB_NAME = "users";

const client = new MongoClient(MONGO_URI);
const dbConnect = async () => {
    try {
        await client.connect();
        console.log("MongoDB is connected successfully.");
        return  client.db(DB_NAME);
    } catch (error) {
        console.log("DB connection Error", error.message);
    }
}
export default dbConnect;
 dbConnect();
