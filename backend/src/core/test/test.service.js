import { Test } from '../../common/database/database.service.js';

// Create a new test
export const createTest = async (req, res) => {
  try {
    const { author_id, category_id, question, option_a, option_b, option_c, option_d, correct_answer } = req.body;
    const test = await Test.create({
      author_id,
      category_id,
      question,
      option_a,
      option_b,
      option_c,
      option_d,
      correct_answer
    });
    res.status(201).json(test);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get all tests
export const getAllTests = async (req, res) => {
  try {
    const tests = await Test.findAll();
    res.status(200).json(tests);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update test by ID
export const updateTest = async (req, res) => {
  try {
    const { author_id, category_id, question, option_a, option_b, option_c, option_d, correct_answer } = req.body;
    const test = await Test.findByPk(req.params.id);
    if (test) {
      await test.update({ author_id, category_id, question, option_a, option_b, option_c, option_d, correct_answer });
      res.status(200).json(test);
    } else {
      res.status(404).json({ error: 'Test not found' });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete test by ID
export const deleteTest = async (req, res) => {
  try {
    const test = await Test.findByPk(req.params.id);
    if (test) {
      await test.destroy();
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'Test not found' });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


// Get a specific test by category and ID
export const getTestByCategoryAndId = async (req, res) => {
  try {
    const { categoryId, id } = req.params;
    const test = await Test.findOne({ where: { category_id: categoryId, id: id } });
    if (test) {
      res.status(200).json(test);
    } else {
      res.status(404).json({ error: 'Test not found in this category' });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get test by ID
export const getTestById = async (req, res) => {
  try {
    const { id } = req.params;
    const test = await Test.findByPk(id);
    if (test) {
      res.status(200).json(test);
    } else {
      res.status(404).json({ error: 'Test not found' });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const getTestsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;  // categoryId URL parametridan olinadi
    const tests = await Test.findAll({
      where: { category_id: categoryId }  // category_id bo'yicha filterlanadi
    });
    console.log(categoryId, tests);
    
    if (tests.length > 0) {
      res.status(200).json(tests);  // Agar testlar mavjud bo'lsa, ularni qaytaradi
    } else {
      res.status(404).json({ error: 'No tests found for this category' });  // Agar topilmasa, xato javob
    }
  } catch (error) {
    res.status(400).json({ error: error.message });  // Xato holatida xatolik haqida javob
  }
};