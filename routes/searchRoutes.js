// searchRoutes.js
import express from 'express';
import { searchProducts } from '../controllers/searchController.js'; // Import the controller

const router = express.Router();

// Search route
router.get('/products/search', searchProducts);

export default router;