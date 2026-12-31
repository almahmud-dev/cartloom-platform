const { uploadImage } = require("./upload.service");

const upload = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: "Image dao" });
  }

  res
    .status(201)
    .json({ success: true, data: await uploadImage(req.file.buffer) });
};

module.exports = { upload };
