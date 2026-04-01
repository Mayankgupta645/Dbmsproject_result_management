const express = require('express');
const router = express.Router();
const Question = require('../models/Question');


router.post('/add', async (req, res) => {
    const question = new Question(req.body);
    const saved = await question.save();
    res.json(saved);
});


router.get('/:examId', async (req, res) => {
    const questions = await Question.find({ examId: req.params.examId });
    res.json(questions);
});


router.delete('/:id', async (req, res) => {
    await Question.findByIdAndDelete(req.params.id);
    res.json({ message: "Question deleted" });
});

module.exports = router;