// controllers/cartController.js
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

export const addToCart = async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const userId = req.user._id;
  console.log("addToCart: Product ID =", productId, "by user", userId);

  try {
    // Try to find the cart for the user and populate the items' product details
    let cart = await Cart.findOne({ user: userId }).populate('items.product');

    if (!cart) {
      // Create a new cart if none exists for the user
      cart = new Cart({
        user: userId,
        items: [{ product: productId, quantity }]
      });
      console.log("No cart found. Creating a new one.");
    } else {
      // Check if the product is already in the cart.
      // Safely compare the product IDs: if item.product doesn't exist then ignore it.
      const existingItem = cart.items.find(item => {
        const prod = item.product;
        if (!prod) return false; // Skip if product is undefined
        const prodId =
          typeof prod === 'object' && prod._id ? prod._id.toString() : prod.toString();
        return prodId === productId;
      });

      if (existingItem) {
        existingItem.quantity += quantity;
        console.log("Product already in cart. Updated quantity:", existingItem.quantity);
      } else {
        cart.items.push({ product: productId, quantity });
        console.log("Product not in cart. Adding new item.");
      }
    }

    await cart.save();
    // Repopulate to have the most up-to-date product details for response.
    await cart.populate('items.product', 'title price imageUrls');
    console.log("Cart saved successfully:", cart);
    res.status(200).json(cart);
  } catch (err) {
    console.error("Error in addToCart:", err.message);
    res.status(500).json({ error: 'Server error', details: err.message });
  }
};

export const getCart = async (req, res) => {
  const userId = req.user._id;
  try {
    const cart = await Cart.findOne({ user: userId }).populate('items.product', 'title price imageUrls');
    if (!cart) return res.status(404).json({ error: 'Cart not found' });
    res.status(200).json(cart);
  } catch (err) {
    console.error("Error in getCart:", err.message);
    res.status(500).json({ error: 'Server error' });
  }
};

export const removeFromCart = async (req, res) => {
  const { productId } = req.body;
  const userId = req.user._id;

  try {
    const cart = await Cart.findOne({ user: userId });
    if (!cart) return res.status(404).json({ error: 'Cart not found' });

    // Remove items by comparing IDs, skipping undefined values
    cart.items = cart.items.filter(item => {
      if (!item.product) return true;
      return item.product.toString() !== productId;
    });
    await cart.save();
    await cart.populate('items.product', 'title price imageUrls');
    res.status(200).json(cart);
  } catch (err) {
    console.error("Error in removeFromCart:", err.message);
    res.status(500).json({ error: 'Server error' });
  }
};
