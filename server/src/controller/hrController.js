const multer = require("multer");
const path = require("path");
const fs = require("fs");

const Job = require("../database/models/Job");
const Application = require("../database/models/Application");
const User = require("../database/models/User");
const { Op } = require("sequelize");
const wsManager = require("../utils/websocketManager");

exports.getHRJobs = async (req, res) => {
  if (req.user.role !== "hr") {
    return res.status(403).json({ message: "Only HR can view this" });
  }

  try {
    const jobs = await Job.findAll({
      where: { hrId: req.user.id },
      include: [
        {
          model: Application,
          as: "Applications", 
          attributes: ["id", "status", "createdAt"]
        }
      ],
      order: [["createdAt", "DESC"]]
    });

    // Add application count to each job
    const jobsWithCount = jobs.map(job => ({
      ...job.toJSON(),
      application_count: job.Applications ? job.Applications.length : 0
    }));

    res.json(jobsWithCount);
  } catch (err) {
    console.error("Error fetching HR jobs:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.createJob = async (req, res) => {
  if (req.user.role !== "hr") {
    return res.status(403).json({ message: "Only HR can post jobs" });
  }

  try {
    const { title, description, positions } = req.body;
    
    const job = await Job.create({ 
      title, 
      description, 
      positions, 
      hrId: req.user.id, 
      filledPositions: 0, 
      isExpired: false 
    });

    // Broadcast new job to all connected users
    wsManager.broadcast({
      type: "NEW_JOB_POSTED",
      data: {
        jobId: job.id,
        title: job.title,
        positions: job.positions,
        createdAt: job.createdAt
      }
    });

    res.status(201).json(job);
  } catch (err) {
    console.error("Error creating job:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.expireJob = async (req, res) => {
  if (req.user.role !== "hr") {
    return res.status(403).json({ message: "Only HR can expire jobs" });
  }

  try {
    const job = await Job.findByPk(req.params.id);
    
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.hrId !== req.user.id) return res.status(403).json({ message: "Not authorized" });
    if (job.isExpired) return res.status(400).json({ message: "Job already expired" });

    job.isExpired = true;
    await job.save();

    wsManager.broadcast({
      type: "JOB_EXPIRED",
      data: { jobId: job.id, title: job.title }
    });

    res.json({ message: "Job expired successfully", job });
  } catch (err) {
    console.error("Error expiring job:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAnalytics = async (req, res) => {
  console.log("Fetching HR Analytics...");
  if (req.user.role !== "hr") {
    return res.status(403).json({ message: "Only HR can view analytics" });
  }

  try {
    const hrId = req.user.id;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [totalJobs, activeJobs, expiredJobs, todayJobs, totalApplications] = await Promise.all([
      Job.count({ where: { hrId } }),
      Job.count({ where: { hrId, isExpired: false } }),
      Job.count({ where: { hrId, isExpired: true } }),
      Job.count({ 
        where: { 
          hrId,
          createdAt: { [Op.gte]: today }
        } 
      }),
      Application.count({
        include: [{
          model: Job,
          as: "Job",  
          where: { hrId },
          attributes: []
        }]
      })
    ]);

    res.json({
      totalJobs,
      activeJobs,
      expiredJobs,
      todayJobs,
      totalApplications
    });
  } catch (err) {
    console.error("Error fetching analytics:", err);
    res.status(500).json({ message: "Server error" });
  }
};

const uploadDir = path.join(__dirname, "../../uploads/resumes");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// accept up to 50 resumes per request
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1E9)}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed!"), false);
    }
  }
}).array("resumes", 50);

// BULK RESUME UPLOAD
exports.uploadResumes = (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      if (err instanceof multer.MulterError) {
        if (err.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({ message: "File too large! Max 10MB allowed." });
        }
        if (err.code === "LIMIT_FILE_COUNT") {
          return res.status(400).json({ message: "Too many files! Max 50 per upload." });
        }
      }
      return res.status(400).json({ message: err.message || "Upload failed" });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    console.log(`HR ${req.user.id} uploaded ${req.files.length} resumes`);

    const uploadedFiles = req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      size: file.size,
      path: file.path
    }));

    res.json({
      message: "Resumes uploaded successfully!",
      count: req.files.length,
      files: uploadedFiles
    });
  });
};