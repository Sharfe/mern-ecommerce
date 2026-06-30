import Product from "../models/Product.js";

// GET /api/products  ->  search + filter + sort + pagination
// Query params (all optional):
//   ?search=phone           -> matches name/brand/category
//   ?category=Electronics   -> exact category filter
//   ?minPrice=100&maxPrice=5000  -> price range
//   ?minRating=4            -> quality (stars) filter
//   ?sort=price_asc | price_desc | rating_desc | newest
//   ?page=1&limit=8         -> pagination
export const getProducts = async (req, res, next) => {
  try {
    const { search = "", category, minPrice, maxPrice, minRating, sort = "newest" } = req.query;
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 8);

    const filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { brand: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
    }
    if (category) filter.category = category;
    if (minRating) filter.rating = { $gte: Number(minRating) };

    // Price range: only add the keys that were provided.
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Translate the friendly "sort" value into a MongoDB sort object.
    const sortMap = {
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      rating_desc: { rating: -1 },
      newest: { createdAt: -1 },
    };
    const sortObj = sortMap[sort] || sortMap.newest;

    const [total, products] = await Promise.all([
      Product.countDocuments(filter),
      Product.find(filter).sort(sortObj).skip((page - 1) * limit).limit(limit),
    ]);

    res.json({ products, page, pages: Math.ceil(total / limit), total });
  } catch (error) {
    next(error);
  }
};

// GET /api/products/:id  ->  one product
export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
};

// GET /api/products/meta/categories  ->  distinct category list (for filter UI)
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Product.distinct("category");
    res.json(categories);
  } catch (error) {
    next(error);
  }
};
