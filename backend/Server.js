const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/OADB");

const questionSchema = new mongoose.Schema({
    company: {type: String, required: true},
    year: {type: Number, required: true},
    topic: {type: String, required: true},
    title: {type: String, required: true},
    question: {type: String, required: true},
    platform: {type: String}
});

const Question = mongoose.model("Question",questionSchema);

//ADD Question
app.post("/questions", async(req,res)=>{
    try{
        const {company, year, topic, title, question, platform} = req.body;
        if(!company || !year || !topic || !title || !question){
            return res.status(400).json({message: "All required fields must be filled"});
        }
        const newQuestion = new Question(req.body);
        await newQuestion.save();
        res.status(201).json({message: "Question Added"});
    }catch(error){
        res.status(500).json({message: "Error adding question"});
    }
});

//GET ALL Questions
app.get("/questions", async(req,res)=>{
    try{
        const questions = await Question.find({},{_id:0,__v:0});
        if(questions.length===0){
            return res.status(404).json({message: "No questions found"});
        }
        res.status(200).json(questions);
    }catch(error){
        res.status(500).json({message: "Error fetching questions"});
    }
});

//FILTER Questions
app.get("/questions/filter", async(req,res)=>{
    try{
        const filter = {};
        if(req.query.company) filter.company = req.query.company;
        if(req.query.year) filter.year = parseInt(req.query.year);
        const questions = await Question.find(filter,{_id:0,__v:0});
        if(questions.length===0){
            return res.status(404).json({message: "No matching questions found"});
        }
        res.status(200).json(questions);
    }catch(error){
        res.status(500).json({message: "Error filtering questions"});
    }
});

//DELETE Questions
app.delete("/questions/:id", async(req,res)=>{
    try{
        const deleteQuestion = await Question.findByIdAndDelete(req.params.id);
        if(!deleteQuestion){
            return res.status(400).json({message: "Question not found"});
        }
        res.status(200).json({message: "Question Deleted Successfully"});
    }catch(error){
        res.status(500).json({message: "Error deleting questions"});
    }
});

app.listen(3000,()=>{
    console.log("Server running");
});



