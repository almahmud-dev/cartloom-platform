const multer = require("multer");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
      return cb(null, true);
    }
    cb(new Error("Shudhu JPG, PNG ba WEBP dao"));
  },
}).single("image");

module.exports = (req, res, next) =>
  upload(req, res, (error) => {
    if (error) error.status = 400;
    next(error);
  });
