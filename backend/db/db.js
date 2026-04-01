const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const url = process.env.MONGODB_URI;

mongoose.connect(process.env.MONGODB_URI);

const db = mongoose.connection;

console.log("url is working");

db.on('connected', () => {
  console.log("Connected to MongoDB");
});

db.on('error', (err) => {
  console.error("MongoDB connection error:", err);
});

db.on('disconnected', () => {
  console.log("disconnected");
});

module.exports = db;