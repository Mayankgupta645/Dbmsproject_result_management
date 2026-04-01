const { type } = require('node:os');
const mongoose = require('mongoose');


const subject = new mongoose.Schema({
    subjectName: {
        type: String,
        required: true
    },
    credits: Number,
    facultyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Faculty'
    }
}, { timestamps: true });

module.exports = mongoose.model('Subject', subject);