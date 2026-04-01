const express = require('express');
const router = express.Router();
const Subject = require('../models/subject');


router.post('/add', async (req, res) => {
    const subject = new Subject(req.body);
    const saved = await subject.save();
    res.json(saved);
});


router.get('/', async (req, res) => {
    const subjects = await Subject.find().populate('facultyId');
    res.json(subjects);
});

module.exports = router;