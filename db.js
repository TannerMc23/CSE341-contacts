const { MongoClient } = require('mongodb');
require('dotenv').config();

const client = new MongoClient(process.env.MONGO_URI);
let db;

const connectDB = async () => {
  if (db) return db;
  await client.connect();
  db = client.db('contactsDB');
  console.log('Connected to MongoDB');
  return db;
};

module.exports = connectDB;