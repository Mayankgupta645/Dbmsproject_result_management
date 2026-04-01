const express = require('express');
const router = express.Router();
const Exam = require('../models/exam');


router.post('/create', async (req, res) => {
    const exam = new Exam(req.body);
    const saved = await exam.save();
    res.json(saved);
});


router.get('/', async (req, res) => {
    const exams = await Exam.find().populate('subjectId');
    res.json(exams);
});

module.exports = router;