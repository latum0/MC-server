import Product from "../models/Product.js";
import mongoose from "mongoose";

// Static user simulation
const STATIC_USER_ID = "65d8f1b5e3a7c12a8c3f4d7a";
const sellerId = "65d8f1b5e3a7c12a8c3f4d7a"; // Hardcoded user ID for simulation

export const getProducts = async (req, res) => {
  try {
    const { category, user } = req.query;
    const filter = {}; // Empty filter = get all products

    // Optional filters
    if (category) filter.category = category;
    if (user) filter.user = user;

    const products = await Product.find(filter).populate('user', 'name email');
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error("Error getting products: ", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getProductsBySeller = async (req, res) => {
  try {
    const { sellerId } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(sellerId)) {
      return res.status(400).json({ success: false, message: "Invalid seller ID" });
    }

    const products = await Product.find({ user: sellerId }).populate('user', 'name email');
    
    if (!products || products.length === 0) {
      return res.status(404).json({ success: false, message: "No products found for this seller" });
    }

    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error("Error getting seller products: ", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID" });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.error("Error getting product by ID: ", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const createProduct = async (req, res) => {
  const { name, description, price, stock, category, image } = req.body;
  const newProduct = await newProduct.save();
const productWithStatus = await Product.findById(newProduct._id).select('-__v'); 
res.status(201).json({ success: true, data: productWithStatus });
  
  if (!name || !description || !price || stock === undefined || !category || !image) {
    return res.status(400).json({
      success: false,
      message: "Please provide name, description, price, stock, category, and image"
    });
  }

  try {
    const newProduct = new Product({
      user: STATIC_USER_ID, // Using static user ID
      name,
      description,
      price,
      stock,
      category,
      image: Array.isArray(image) ? image : [image], // Ensure image is an array
    });

    await newProduct.save();
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.error("Error creating product: ", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid product ID" });
    }

    // Convert 'image' to array if it's not already
    if (req.body.image && !Array.isArray(req.body.image)) {
      req.body.image = [req.body.image];
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: updatedProduct });
  } catch (error) {
    console.error("Error updating product: ", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

// In deleteProduct (add ownership check)
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { sellerId } = req.query; // Get sellerId from query params

    if (!mongoose.Types.ObjectId.isValid(id) || !mongoose.Types.ObjectId.isValid(sellerId)) {
      return res.status(400).json({ success: false, message: "Invalid IDs" });
    }

    const product = await Product.findById(id);
    
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    // Check ownership
    if (product.user.toString() !== sellerId) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    const deletedProduct = await Product.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product: ", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};