
const express = require("express");
const router = express.Router();

const Progress = require("../models/Progress");
const Course = require("../models/Course");
const authMiddleware = require("../middleware/authMiddleware");

// GET progress for a particular course
router.get("/:courseId", authMiddleware, async (req, res) => {
  try {
    const courseId = Number(req.params.courseId);

    if (!Number.isInteger(courseId) || courseId <= 0) {
      return res.status(400).json({ message: "Invalid course ID" });
    }

    const progress = await Progress.findOne({
      userId: req.userId,
      courseId,
    });

    res.status(200).json({
      completedLessons: progress ? progress.completedLessons : [],
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch progress" });
  }
});

// POST: mark a lesson as completed
router.post("/:courseId/complete", authMiddleware, async (req, res) => {
  try {
    const courseId = Number(req.params.courseId);
    const lessonId = Number(req.body.lessonId);

    if (
      !Number.isInteger(courseId) ||
      courseId <= 0 ||
      !Number.isInteger(lessonId) ||
      lessonId <= 0
    ) {
      return res.status(400).json({ message: "Invalid course or lesson ID" });
    }

    const course = await Course.findOne({ id: courseId });

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const lessonExists = course.lessons.some(
      (lesson) => lesson.id === lessonId
    );

    if (!lessonExists) {
      return res.status(404).json({ message: "Lesson not found" });
    }

    const progress = await Progress.findOneAndUpdate(
      {
        userId: req.userId,
        courseId,
      },
      {
        $addToSet: { completedLessons: lessonId },
      },
      {
        returnDocument: "after",
        upsert: true,
        setDefaultsOnInsert: true,
      }
    );

    res.status(200).json({
      message: "Lesson marked as completed",
      completedLessons: progress.completedLessons,
    });
  } catch (error) {
    console.error("Progress update error:", error);
    res.status(500).json({ message: "Failed to update progress" });
  }
});

module.exports = router;
