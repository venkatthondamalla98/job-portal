const { Sequelize } = require("sequelize");
const Job = require("../database/models/Job");
const Application = require("../database/models/Application");


//fetch-jobs
exports.getJobsForUser = async (req, res) => {
  if (req.user.role !== "user") return res.status(403).json({ message: "Only users can view jobs" });

  try {
    const jobs = await Job.findAll({
      where: { isExpired: false },
      order: [["createdAt", "DESC"]]
    });
    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// apply jobs
exports.applyJob = async (req, res) => {
  if (req.user.role !== "user") return res.status(403).json({ message: "Only users can apply" });

  const t = await Job.sequelize.transaction();

  try {
    const job = await Job.findOne({
      where: { id: req.params.id },
      lock: t.LOCK.UPDATE,
      transaction: t
    });

    if (!job || job.isExpired || job.filledPositions >= job.positions) {
      await t.rollback();
      return res.status(400).json({ message: "No positions available" });
    }

    const existing = await Application.findOne({
      where: { jobId: job.id, userId: req.user.id },
      transaction: t
    });

    if (existing) {
      await t.rollback();
      return res.status(400).json({ message: "Already applied" });
    }

    await Application.create({ jobId: job.id, userId: req.user.id }, { transaction: t });

    job.filledPositions += 1;
    if (job.filledPositions >= job.positions) {
      job.isExpired = true;
    }

    await job.save({ transaction: t });
    await t.commit();

    res.json({ message: "Applied successfully", job });
  } catch (err) {
    await t.rollback();
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
