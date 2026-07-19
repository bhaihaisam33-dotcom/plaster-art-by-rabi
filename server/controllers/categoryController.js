import Category from "../models/Category.js";

// @route GET /api/categories  (public — only active ones, used on Home page)
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ displayOrder: 1, createdAt: 1 });
    res.json({ success: true, categories });
  } catch (error) {
    next(error);
  }
};

// @route GET /api/admin/categories  (admin — everything, including inactive)
export const getAllCategoriesAdmin = async (req, res, next) => {
  try {
    const categories = await Category.find({}).sort({ displayOrder: 1, createdAt: 1 });
    res.json({ success: true, categories });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/admin/categories  (admin)
export const createCategory = async (req, res, next) => {
  try {
    const exists = await Category.findOne({ key: req.body.key });
    if (exists) {
      res.status(400);
      throw new Error("A homepage tile for this category already exists — edit it instead.");
    }
    const category = await Category.create(req.body);
    res.status(201).json({ success: true, category });
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/admin/categories/:id  (admin)
export const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!category) {
      res.status(404);
      throw new Error("Category tile not found");
    }
    res.json({ success: true, category });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/admin/categories/:id  (admin)
export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) {
      res.status(404);
      throw new Error("Category tile not found");
    }
    res.json({ success: true, message: "Category tile removed" });
  } catch (error) {
    next(error);
  }
};
