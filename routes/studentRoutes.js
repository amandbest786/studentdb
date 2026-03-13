const express = require('express');
const router = express.Router();

const controller = require('../controllers/studentController');

router.post('/student',controller.createStudent);

router.post('/course',controller.createCourse);

router.post('/add-course',controller.addCourse);

module.exports = router;