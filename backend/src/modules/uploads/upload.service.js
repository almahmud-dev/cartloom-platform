const cloudinary = require("../../config/cloudinary");

const uploadImage = (buffer) =>
  new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: "cartloom" }, (error, result) => {
        if (error) return reject(error);
        resolve({ url: result.secure_url, publicId: result.public_id });
      })
      .end(buffer);
  });

const deleteImage = async (publicId) => {
  if (!publicId) return;

  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error("Image delete failed:", error.message);
  }
};

module.exports = { uploadImage, deleteImage };
