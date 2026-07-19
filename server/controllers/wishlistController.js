import User from "../models/User.js";

// @route GET /api/wishlist (protected)
export const getWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate("wishlist");
    res.json({ success: true, wishlist: user.wishlist });
  } catch (error) {
    next(error);
  }
};

// @route POST /api/wishlist/:productId (protected)
export const addToWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const { productId } = req.params;

    if (!user.wishlist.some((id) => id.toString() === productId)) {
      user.wishlist.push(productId);
      await user.save();
    }

    const populated = await user.populate("wishlist");
    res.json({ success: true, wishlist: populated.wishlist });
  } catch (error) {
    next(error);
  }
};

// @route DELETE /api/wishlist/:productId (protected)
export const removeFromWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const { productId } = req.params;

    user.wishlist = user.wishlist.filter((id) => id.toString() !== productId);
    await user.save();

    const populated = await user.populate("wishlist");
    res.json({ success: true, wishlist: populated.wishlist });
  } catch (error) {
    next(error);
  }
};
