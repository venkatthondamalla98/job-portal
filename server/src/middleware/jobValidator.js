const { body, param, validationResult } = require("express-validator");

exports.createJobValidator = [
  body("title")
    .trim()
    .notEmpty().withMessage("Job title is required")
    .isLength({ min: 3, max: 200 }).withMessage("Title must be between 3-200 characters"),
  
  body("description")
    .trim()
    .notEmpty().withMessage("Job description is required")
    .isLength({ min: 10, max: 2000 }).withMessage("Description must be between 10-2000 characters"),
  
  body("positions")
    .isInt({ min: 1, max: 100 }).withMessage("Positions must be between 1-100")
    .toInt(),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validation failed", errors: errors.array() });
    }
    next();
  }
];

exports.applyJobValidator = [
  param("id")
    .isInt().withMessage("Invalid job ID")
    .toInt(),

  body("coverLetter")
    .optional()
    .trim()
    .isLength({ max: 1000 }).withMessage("Cover letter must be less than 1000 characters"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validation failed", errors: errors.array() });
    }
    next();
  }
];

exports.expireJobValidator = [
  param("id")
    .isInt().withMessage("Invalid job ID")
    .toInt(),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: "Validation failed", errors: errors.array() });
    }
    next();
  }
];