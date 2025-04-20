import express from 'express';

import mongoose from 'mongoose';
import Product from "../models/Product.js"
import { createProducts, deleteProducts, getProducts } from '../controllers/productController.js';

const router = express.Router();

router.post("/", createProducts)

router.delete("/:id", deleteProducts);




router.get("/",getProducts );

export default router;