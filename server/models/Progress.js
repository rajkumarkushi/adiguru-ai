
const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    courseId: {
      type: Number,
      required: true,
    },

    completedLessons: {
      type: [Number],
      default: [],
    },

    passedQuizzes: {
      type: [Number],
      default: [],
    },
  },
  { timestamps: true }
);

progressSchema.index(
  { userId: 1, courseId: 1 },
  { unique: true }
);

const Progress = mongoose.model("Progress", progressSchema);

module.exports = Progress;
