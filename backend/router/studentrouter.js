const express = require('express');
const router = express.Router();
const Student = require('../models/student');


router.post('/add', async (req, res) => {
    try {
        const student = new Student(req.body);
        const saved = await student.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});
router.get('/', async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

router.get('/:id', async (req, res) => {
    const student = await Student.findById(req.params.id);
    res.json(student);
});


router.put('/:id', async (req, res) => {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});


router.delete('/:id', async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted" });
});

module.exports = router;