const { type } = require('node:os');
const mongoose = require('mongoose');

const question = new mongoose.Schema({
    examId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Exam'
    },
    questionText: {
        type: String,
        required: true
    },
    maxMarks: Number
}, { timestamps: true });

module.exports = mongoose.model('Question', question);