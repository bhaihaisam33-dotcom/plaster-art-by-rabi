// @route POST /api/upload  (admin only, multipart/form-data, field name "images")
// Receives actual image files picked from the device's file explorer/gallery
// (not pasted URLs) and returns the public URL(s) to store on the product.
export const uploadImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      res.status(400);
      throw new Error("No image files were received");
    }

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const urls = req.files.map((file) => `${baseUrl}/uploads/${file.filename}`);

    res.status(201).json({ success: true, urls });
  } catch (error) {
    next(error);
  }
};
