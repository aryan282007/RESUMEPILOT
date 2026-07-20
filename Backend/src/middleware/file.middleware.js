const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 3 * 1024 * 1024, // 3MB
  },
});

const uploadResume = (req, res, next) => {
  upload.fields([
    { name: "resume", maxCount: 1 },
    { name: "resumeFile", maxCount: 1 },
  ])(req, res, (err) => {
    if (err) {
      return next(err);
    }

    const uploadedFile = req.files?.resume?.[0] || req.files?.resumeFile?.[0];
    req.file = uploadedFile;
    next();
  });
};

module.exports = uploadResume;