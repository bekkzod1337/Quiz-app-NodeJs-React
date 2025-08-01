import { Router } from 'express';
import {
  createTest,
  getAllTests,
  getTestById,
  updateTest,
  deleteTest,
  getTestsByCategory,
  getTestByCategoryAndId
} from '../core/test/test.service.js';

const testRouter = Router();

// Create a new test
testRouter.post('/', createTest);

// Get all tests
testRouter.get('/', getAllTests);

// Get a test by ID
testRouter.get('/:id', getTestById);

// Update a test by ID
testRouter.put('/:id', updateTest);

// Delete a test by ID
testRouter.delete('/:id', deleteTest);

// Get a specific test by category and test ID
testRouter.get('/category/:categoryId/tests/:id', getTestByCategoryAndId); // Kategoriya va ID bo'yicha maxsus test olish
testRouter.get('/category/:categoryId/tests', getTestsByCategory); 
export default testRouter;
