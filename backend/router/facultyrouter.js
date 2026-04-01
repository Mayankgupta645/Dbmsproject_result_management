const express = require('express');
const router = express.Router();
const Faculty = require('../models/faculty');


router.post('/add', async (req, res) => {
    const faculty = new Faculty(req.body);
    const saved = await faculty.save();
    res.json(saved);
});


router.get('/', async (req, res) => {
    const data = await Faculty.find();
    res.json(data);
});

module.exports = router;