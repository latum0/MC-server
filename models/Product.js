import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    // General Product Information

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required']
    },
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: false,  // Pas obligatoire
      trim: true,       // Supprimer les espaces avant et après
      default: null,    // Permettre une valeur par défaut à null
    },

    // Pricing Details
    price: {
      type: Number,
      required: [true, 'Product price is required'],
      min: [0, 'Price cannot be negative'],
    },
    salePrice: {
      type: Number,
      min: [0, 'Sale price cannot be negative'],
      default: null, // Optional field for discounted prices
    },

    // Inventory Management
    stock: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      min: [0, 'Stock cannot be negative'],
    },
    isAvailable: {
      type: Boolean,
      default: true, // Indicates if the product is available for purchase
    },

    // Categories and Tags
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Electronics', 'Clothing', 'Home', 'Books', 'Other'], // Example categories
    },
    tags: {
      type: [String], // Array of tags for filtering/searching
      default: [],
    },

    // Images
    image: {
      type: [String], // Array of image URLs
      required: [true, 'At least one image is required'],
      validate: {
        validator: (value) => value.length > 0,
        message: 'At least one image URL is required',
      },
    },

    // Ratings and Reviews
    rating: {
      type: Number,
      default: 0, // Average rating (calculated dynamically or manually)
      min: [0, 'Rating cannot be negative'],
      max: [5, 'Rating cannot exceed 5'],
    },
    reviews: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User', // Reference to the User model (if applicable)
        },
        rating: {
          type: Number,
          required: true,
          min: [1, 'Review rating must be at least 1'],
          max: [5, 'Review rating cannot exceed 5'],
        },
        comment: {
          type: String,
          trim: true,
        },
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    // Timestamps
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true, // Automatically manages createdAt and updatedAt fields
  }
);

// Pre-save hook to update the average rating based on reviews
productSchema.pre('save', async function (next) {
  if (this.reviews && this.reviews.length > 0) {
    const totalRatings = this.reviews.reduce((sum, review) => sum + review.rating, 0);
    this.rating = totalRatings / this.reviews.length;
  } else {
    this.rating = 0;
  }
  next();
});

// Create and export the Product model
const Product = mongoose.model('Product', productSchema);
export default Product;