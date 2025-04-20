import Product from "../models/Product.js";
import mongoose from "mongoose";


export const getProducts = async (req, res) => {

  try {
   
    const products = await Product.find({  });

   
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error("Error in Get product by name: ", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
}

export const createProducts = async (req,res  )=>{
  const product = req.body;
  if(!product.name || !product.price || !product.image){
    return res.status(400).json({success:false , message:"Please provide all fields"})
  }

  const newProduct = new Product(product)

  try{
    await newProduct.save();
    res.status(201).json({success: true , data:newProduct});
  }catch(error){
    console.error("Error in Create product: " , error.message);
    res.status(500).json({success: false, message:"Server error"});
  }
  
}


export const deleteProducts = async (req, res) => {
  const { id } = req.params;
  console.log("id: ", id);

  try {
    // Attempt to find and delete the product by ID
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    // If deletion was successful, return a success response
    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error in Delete product: ", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
}