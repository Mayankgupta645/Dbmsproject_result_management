const express = require('express');
const cors = require('cors');
const db = require('../backend/db/db');
const app = express();

app.use(cors()); 
app.use(express.json());

app.get('/home', (req, res) => {
    res.send("Welcome to the Result Management System");
});

app.use('/student',  require('./router/studentrouter'));
app.use('/faculty',  require('./router/facultyrouter'));
app.use('/subject',  require('./router/subjectroute'));
app.use('/exam',     require('./router/examrouter'));
app.use('/question', require('./router/questionrouter'));
app.use('/result',   require('./router/resultrouter'));

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});