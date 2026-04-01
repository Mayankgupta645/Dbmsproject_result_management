const { type } = require('node:os');
const mongoose = require('mongoose');


const result = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student'
    },
    examId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Exam'
    },
    marksObtained: Number,
    grade: String,
    status: String
}, { timestamps: true });

module.exports = mongoose.model('Result', result);