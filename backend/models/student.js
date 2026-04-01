
const mongoose = require('mongoose');
const student = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: String,
    dob: Date,
    department: String,
    semester: Number
}, { timestamps: true });

module.exports = mongoose.model('Student', student);