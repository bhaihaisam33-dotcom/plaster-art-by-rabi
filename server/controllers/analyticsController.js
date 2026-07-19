import Visit from "../models/Visit.js";
import Product from "../models/Product.js";

// @route POST /api/analytics/track  (public, fired once per browser session)
export const trackVisit = async (req, res, next) => {
  try {
    const { path } = req.body;
    Visit.create({ path: path || "/" }).catch(() => {});
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

// @route GET /api/admin/analytics  (admin)
export const getAnalytics = async (req, res, next) => {
  try {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(now.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const [totalVisits, visitsToday, recentVisits] = await Promise.all([
      Visit.countDocuments(),
      Visit.countDocuments({ createdAt: { $gte: startOfToday } }),
      Visit.find({ createdAt: { $gte: sevenDaysAgo } }).select("createdAt"),
    ]);

    // bucket the last 7 days into day labels for a simple bar chart
    const last7Days = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(sevenDaysAgo);
      d.setDate(sevenDaysAgo.getDate() + i);
      const dayLabel = d.toLocaleDateString("en-PK", { weekday: "short" });
      const count = recentVisits.filter((v) => {
        const vd = new Date(v.createdAt);
        return vd.toDateString() === d.toDateString();
      }).length;
      return { day: dayLabel, count };
    });

    // ratings overview across the whole catalog
    const products = await Product.find({}).select("rating numReviews reviews name");
    const totalReviews = products.reduce((acc, p) => acc + p.numReviews, 0);
    const ratedProducts = products.filter((p) => p.numReviews > 0);
    const averageRating =
      ratedProducts.length > 0
        ? ratedProducts.reduce((acc, p) => acc + p.rating, 0) / ratedProducts.length
        : 0;

    const recentReviews = products
      .flatMap((p) => p.reviews.map((r) => ({ ...r.toObject(), productName: p.name })))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

    res.json({
      success: true,
      analytics: {
        totalVisits,
        visitsToday,
        last7Days,
        totalReviews,
        averageRating: Number(averageRating.toFixed(1)),
        recentReviews,
      },
    });
  } catch (error) {
    next(error);
  }
};
