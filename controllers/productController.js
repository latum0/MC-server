// controllers/productController.js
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
    console.error("Error getting products: ", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Get products by authenticated seller
export const getProductsBySeller = async (req, res) => {
  try {
    const { _id: sellerId } = req.user;

    if (!mongoose.Types.ObjectId.isValid(sellerId)) {
      return res.status(400).json({ success: false, message: "Invalid seller ID" });
    }

    const products = await Product.find({ user: sellerId }).populate('user', 'name email');

    if (!products.length) {
      return res.status(404).json({ success: false, message: "No products found for this seller" });
    }

    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error("Error getting seller products: ", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Get product by ID with user info
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID" });
    }

    const product = await Product.findById(id).populate('user', 'name email');

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.error("Error getting product by ID: ", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Create new product (uses authenticated user ID)
export const createProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category, image } = req.body;

    if (!name || !description || !price || stock === undefined || !category || !image) {
      return res.status(400).json({
        success: false,
        message: "Please provide name, description, price, stock, category, and image",
      });
    }

    const imageArray = Array.isArray(image) ? image : [image];
    const { _id: userId } = req.user; // Authenticated user

    const newProduct = new Product({
      user: userId,
      name,
      description,
      price,
      stock,
      category,
      image: imageArray,
    });

    await newProduct.save();
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.error("Error creating product: ", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Update existing product (with ownership check)
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID" });
    }

    const { body } = req;
    if (body.image && !Array.isArray(body.image)) {
      body.image = [body.image];
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    if (product.user.toString() !== req.user._id) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, data: updatedProduct });
  } catch (error) {
    console.error("Error updating product: ", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Delete product (with ownership check)
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID" });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    if (product.user.toString() !== req.user._id) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    await Product.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product: ", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};