import { MongoClient } from 'mongodb';
import 'dotenv/config'

let db
export async function connect() {
    if (db) return db
    const uri = process.env.URI    
    const client = new MongoClient(uri);
    await client.connect();
    db = client.db("complaintsDB")
    console.log("connected to MongoDB!", db.databaseName);
    return db
}
