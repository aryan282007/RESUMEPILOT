const mongoose = require('mongoose');

const techincalQuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Technical question is required']
  },
  intention: {
    type: String,
    required: [true, 'Intention is required']
  },
  answer: {
    type: String,
    required: [true, 'Answer is required']
  }
}, {
  _id: false
});

const behavioralQuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: [true, 'Behavioral question is required']
  },
  intention: {
    type: String,
    required: [true, 'Intention is required']
  },
  answer: {
    type: String,
    required: [true, 'Answer is required']
  }
}, {
  _id: false
});

const skillGapSchema = new mongoose.Schema({
  skill: {
    type: String,
    required: [true, 'Skill is required']
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high'],
    required: [true, 'Severity is required']
  }
}, {
  _id: false
});

const preparationPlanSchema = new mongoose.Schema({
  day: {
    type: Number,
    required: [true, 'Day is required']
  },
  focus: {
    type: String,
    required: [true, 'Focus is required']
  },
  tasks: {
    type: [String],
    required: [true, 'Tasks are required']
  }
}, {
  _id: false
});

const interviewReportSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required']
  },
  jobDescription: {
    type: String,
    required: [true, 'Job description is required']
  },
  resume: {
    type: String,
    required: true
  },
  selfDescription: {
    type: String,
    required: true
  },
  matchScore: {
    type: Number,
    min: 0,
    max: 100,
    required: true
  },
  technicalQuestions: [techincalQuestionSchema],
  behavioralQuestions: [behavioralQuestionSchema],
  skillGaps: [skillGapSchema],
  preparationPlan: [preparationPlanSchema],
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true
  }
}, {
  timestamps: true
});

const interviewReportModel = mongoose.model('InterviewReport', interviewReportSchema);

module.exports = interviewReportModel;
