const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  await mongoose.connect(process.env.MONGO_URI, {
    dbName: 'contactsDB'
  });
  console.log('Connected to MongoDB');
  return mongoose.connection;
};

module.exports = connectDB;