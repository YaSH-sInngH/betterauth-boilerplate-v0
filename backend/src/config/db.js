import "dotenv/config";
import { MongoClient } from "mongodb";

const { MONGO_URI } = process.env;
if (!MONGO_URI) {
  throw new Error("MONGO_URI is not set. Check backend/.env.");
}

const client = new MongoClient(MONGO_URI);

await client.connect();

export const db = client.db();
