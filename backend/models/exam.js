const { type } = require('node:os');
const mongoose = require('mongoose');


const exam = new mongoose.Schema({
    subjectId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject'
    },
    examDate: Date,
    totalMarks: Number,
    duration: Number
}, { timestamps: true });

module.exports = mongoose.model('Exam', exam);