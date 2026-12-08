
const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
  {
    // Which student owns this progress?
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Which course is the student learning?
    courseId: {
      type: Number,
      required: true,
    },

    // Which lessons has the student completed?
    completedLessons: {
      type: [Number],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// One progress document per student per course
progressSchema.index(
  { userId: 1, courseId: 1 },
  { unique: true }
);

const Progress = mongoose.model("Progress", progressSchema);

module.exports = Progress;
