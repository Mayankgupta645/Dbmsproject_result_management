const { Schema, model } = require('mongoose');
const mongoose = require('mongoose');


const faculty= new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    department: String,
    phone: String
}, { timestamps: true });

module.exports = mongoose.model('Faculty', faculty);