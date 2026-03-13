const {Student,Course} = require('../models/association');

exports.createStudent = async (req,res)=>{

    try{

        const student = await Student.create({
            name:req.body.name
        });

        res.json(student);

    }
    catch(err){
        res.json(err);
    }

}

exports.createCourse = async (req,res)=>{

    try{

        const course = await Course.create({
            courseName:req.body.courseName
        });

        res.json(course);

    }
    catch(err){
        res.json(err);
    }

}

exports.addCourse = async (req,res)=>{

    try{

        const student = await Student.findByPk(req.body.studentId);
        const course = await Course.findByPk(req.body.courseId);

        await student.addCourse(course);

        res.json("Course added to student");

    }
    catch(err){
        res.json(err);
    }

}