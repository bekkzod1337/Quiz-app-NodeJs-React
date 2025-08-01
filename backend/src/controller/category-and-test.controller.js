import { Router } from 'express';
import {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory
} from '../core/category/category.service.js';
import {
  createTest,
  getAllTestsByCategory,
  getTestById,
  updateTest,
  deleteTest,
  getTestByCategoryAndId // Yangi servis funksiyasi
} from '../core/test/test.service.js';

const categoryAndTestRouter = Router();

// Create a new category
categoryAndTestRouter.post('/category', createCategory);

// Get all categories
categoryAndTestRouter.get('/categories', getAllCategories);

// Get a category by ID
categoryAndTestRouter.get('/category/:id', getCategoryById);

// Update a category by ID
categoryAndTestRouter.put('/category/:id', updateCategory);

// Delete a category by ID
categoryAndTestRouter.delete('/category/:id', deleteCategory);

// Create a new test for a category
categoryAndTestRouter.post('/category/:categoryId/test', createTest);

// Get all tests for a specific category
categoryAndTestRouter.get('/category/:categoryId/tests', getAllTestsByCategory);

// Get a specific test by ID
categoryAndTestRouter.get('/test/:id', getTestById);

// Get a specific test for a specific category by ID
categoryAndTestRouter.get('/category/:categoryId/test/:id', getTestByCategoryAndId); // Yangi endpoint

// Update a specific test by ID
categoryAndTestRouter.put('/test/:id', updateTest);

// Delete a specific test by ID
categoryAndTestRouter.delete('/test/:id', deleteTest);

export default categoryAndTestRouter;
