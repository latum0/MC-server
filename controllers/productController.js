import Product from "../models/Product.js";
import mongoose from "mongoose";

// ✅ Get all products (with optional filters)
export const getProducts = async (req, res) => {
  try {
    const { category, user } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (user) filter.user = user;

    const products = await Product.find(filter).populate('user', 'name email');
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error("Error getting products:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Get products by authenticated seller
export const getProductsBySeller = async (req, res) => {
  try {
    const sellerId = req.user._id; // Get seller ID from token

    if (!mongoose.Types.ObjectId.isValid(sellerId)) {
      return res.status(400).json({ success: false, message: "Invalid seller ID" });
    }

    const products = await Product.find({ user: sellerId }).populate("user", "name email");

    // Instead of returning 404, return an empty array.
    return res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error("Error getting seller products:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Get product by ID with user info
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid product ID" });
    }

    const product = await Product.findById(id).populate("user", "name email");

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.error("Error getting product by ID:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Create new product (uses authenticated user ID)
export const createProduct = async (req, res) => {
  try {
    let { name, description, price, stock, category, image } = req.body;

    // Validate required fields (removed image requirement)
    const missingFields = [];
    if (!name?.trim()) missingFields.push("name");
    if (!description?.trim()) missingFields.push("description");
    if (typeof price !== "number" || price < 0) missingFields.push("price");
    if (typeof stock !== "number" || stock < 0) missingFields.push("stock");
    if (!category) missingFields.push("category");

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing or invalid fields: ${missingFields.join(", ")}`,
        fields: missingFields,
      });
    }

    // If image is not provided or is not a proper array, default to empty array.
    const imageArray = Array.isArray(image) ? image : [];
    
    const newProduct = await Product.create({
      user: req.user._id,
      name: name.trim(),
      description: description.trim(),
      price,
      stock,
      category,
      image: imageArray,
      salePrice: req.body.salePrice || undefined,
    });

    const populatedProduct = await Product.findById(newProduct._id).populate(
      "user",
      "name email"
    );

    res.status(201).json({
      success: true,
      data: populatedProduct,
      message: "Product created successfully",
    });
  } catch (error) {
    console.error("Product creation error:", error);

    // Handle validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: messages,
      });
    }

    // Handle duplicate key errors
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Product with this name already exists",
      });
    }

    res.status(500).json({
      success: false,
      message: "Product creation failed. Please try again.",
    });
  }
};

// ✅ Update existing product (with ownership check)
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid product ID" });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    if (product.user.toString() !== req.user._id) {
      return res
        .status(403)
        .json({ success: false, message: "Unauthorized" });
    }

    const updateData = { ...req.body };

    if (updateData.image && !Array.isArray(updateData.image)) {
      updateData.image = [updateData.image];
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).populate("user", "name email");

    res.status(200).json({ success: true, data: updatedProduct });
  } catch (error) {
    console.error("Error updating product:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Delete product (with ownership check)
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid product ID" });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    if (product.user.toString() !== req.user._id) {
      return res
        .status(403)
        .json({ success: false, message: "Unauthorized" });
    }

    await Product.findByIdAndDelete(id);

    res
      .status(200)
      .json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
