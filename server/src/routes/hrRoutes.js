const express = require("express");
const router = express.Router();
const { createJob, getHRJobs, expireJob, getAnalytics, uploadResumes } = require("../controller/hrController");
const authMiddleware = require("../middleware/authMiddleware");
const { createJobValidator, expireJobValidator } = require("../middleware/jobValidator");

router.get("/jobs", authMiddleware, getHRJobs);
router.post("/jobs", authMiddleware, createJobValidator, createJob);
router.post("/jobs/:id/expire", authMiddleware, expireJobValidator, expireJob);
router.get("/analytics", authMiddleware, getAnalytics);
router.post("/upload-resumes", authMiddleware, uploadResumes);

module.exports = router;