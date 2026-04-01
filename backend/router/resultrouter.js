const express = require('express');
const router = express.Router();
const Result = require('../models/result');


router.post('/add', async (req, res) => {
    const result = new Result(req.body);
    const saved = await result.save();
    res.json(saved);
});


router.get('/student/:id', async (req, res) => {
    const result = await Result.find({ studentId: req.params.id })
        .populate('examId');
    res.json(result);
});


router.get('/exam/:id', async (req, res) => {
    const result = await Result.find({ examId: req.params.id })
        .populate('studentId');
    res.json(result);
});

module.exports = router;