const express = require("express");
const router = express.Router();
const { getJobsForUser, applyJob } = require("../controller/userController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/fetch-jobs", authMiddleware, getJobsForUser);
router.post("/apply/:id", authMiddleware, applyJob);

module.exports = router;
