const mongoose = require("mongoose");
const { Schema } = mongoose;

const technicalQuestionSchema = new Schema(
  {
    question: {
      type: String,
      required: [true, "Technical Question is Required"],
    },
    intention: {
      type: String,
      required: [true, "Intention is Required"],
    },
    answer: {
      type: String,
      required: [true, "Answer is Required"],
    },
  },
  {
    _id: false,
  },
);

const behavioralQuestionSchema = new Schema(
  {
    question: {
      type: String,
      required: [true, "Behavioral Question is Required"],
    },
    intention: {
      type: String,
      required: [true, "Intention is Required"],
    },
    answer: {
      type: String,
      required: [true, "Answer is Required"],
    },
  },
  {
    _id: false,
  },
);

const skillGapSchema = new Schema(
  {
    skill: {
      type: String,
      required: [true, "Skill is Required"],
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high"],
      required: [true, "Severity is Required"],
    },
  },
  {
    _id: false,
  },
);

const preparationPlanSchema = new Schema(
  {
    day: {
      type: Number,
      required: [true, "Day is Required"],
    },
    focus: {
      type: String,
      required: [true, "Focus is Required"],
    },
    tasks: {
      type: String,
      required: [true, "Task is Required"],
    },
  },
  {
    _id: false,
  },
);

const interviewReportSchema = new Schema(
  {
    jobDescription: {
      type: String,
      required: [true, "Job Description is required"],
    },
    resume: {
      type: String,
    },
    selfDescription: {
      type: String,
    },
    matchScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestions: [behavioralQuestionSchema],
    skillGap: [skillGapSchema],
    preparationPlan: [preparationPlanSchema],
  },
  { timestamps: true },
);

const InterviewReport = mongoose.model(
  "InterviewReport",
  interviewReportSchema,
);

module.exports = InterviewReport;
