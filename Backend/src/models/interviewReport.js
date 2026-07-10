const mongoose = require('mongoose');

const techincalQuestionSchema = new mongoose.Schema({
  Question : {
    type : String,
    required : [true, 'Technical Question required']
  },
   Intention : {
    type : String,
    required : [true, 'Intention is required']
  },
   Answer : {
    type : String,
    required : [true, 'Ansewer is required']
  }
},{
  _id : false
});


const behaviourQuestionSchema = new mongoose.Schema({
  Question : {
    type : String,
    required : [true, 'behaviour Question required']
  },
   Intention : {
    type : String,
    required : [true, 'Intention is required']
  },
   Answer : {
    type : String,
    required : [true, 'Ansewer is required']
  }
},{
  _id : false
});


const skillGapSchema = new mongoose.Schema({
  Skill : {
    type : String,
    required : [true, "Skill is required"]
  },
  Severity : {
    type : String,
    enum : ["low", "medium", "high"],
    required : [true, "Severity is required"]
  }
},{
  _id : false
});

const prepationPlanSchema = new mongoose.Schema({
Day : {
    type : String,
    required : [true, "Skill is required"]
  },
  focus : {
     type : String,
    required : [true, "focus is required"]
  },
  tasks : {
    type : String,
    required : [true, "tasks is required"]
  }
});


const interviewReportSchema = new mongoose.Schema({
  jobDescripition : {
    type : String,
    required : [true, 'job descripition required']
  },
  resume : {
    type : String,
  },
  selfDescripiton : {
    type : String,
  },
  matchScore : {
    type : Number,
    min : 0,
    max: 100
  },
  
  technicalQuestion : [ techincalQuestionSchema],
  behaviourQuestion : [behaviourQuestionSchema],
  skillGaps : [skillGapSchema],
  prepationPlan : [prepationPlanSchema]
},{
  timestamps : true
});

const interviewReportModel = mongoose.model("interviewSchema", interviewReportSchema);

module.exports = interviewReportModel;
