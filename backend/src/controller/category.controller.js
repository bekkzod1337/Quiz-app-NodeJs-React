import { Router } from 'express';
import {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
} from '../core/category/category.service.js';

const categoryRouter = Router();

// Create a new category
categoryRouter.post('/', createCategory);

// Get all categories
categoryRouter.get('/', getAllCategories);

// Get a category by ID
categoryRouter.get('/:id', getCategoryById);

// Update a category by ID
categoryRouter.put('/:id', updateCategory);

// Delete a category by ID
categoryRouter.delete('/:id', deleteCategory);

export default categoryRouter;
