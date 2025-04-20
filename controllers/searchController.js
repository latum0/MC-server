// searchController.js
import Product from '../models/Product.js'; // Import the Product model

// Controller function to handle product search
export const searchProducts = async (req, res) => {
  try {
    const query = req.query.q; // Get the search query from the URL
    if (!query) {
      return res.status(200).json({ success: true, data: [] }); // Return empty array for no query
    }

    const regex = new RegExp(query, 'i'); // Case-insensitive regex

    // Find products matching the query in name or description
    const products = await Product.find({
      $or: [
        { name: { $regex: regex } }, // Match query in the "name" field
        { description: { $regex: regex } } // Match query in the "description" field
      ]
    }).limit(5); // Limit to 5 results for recommendations

    res.status(200).json({ success: true, data: products });
  } catch (error) {
    console.error('Search error:', error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};