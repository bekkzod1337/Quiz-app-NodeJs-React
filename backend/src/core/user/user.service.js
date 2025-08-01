import { User } from '../../common/database/database.service.js';
import swaggerJsDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import jwt from 'jsonwebtoken';
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'ERP API',
      version: '1.0.0',
      description: 'ERP System API Documentation',
    },
    servers: [
      {
        url: 'http://localhost:3000', // O'zgartirilishi mumkin
      },
    ],
  },
  apis: ['./controller/*.js'], // Controller fayllariga yo'l
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);

export const setupSwagger = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));
};

// Register user
export const registerUser = async (req, res) => {
  try {
    const { first_name, second_name, email, password } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ error: 'Email already in use' });
    }
    const user = await User.create({ first_name, second_name, email, password });

    // JWT token yaratish
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: '1h', 
    });

    res.status(201).json({
      message: 'Registration successful',
      user,
      token,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const createUser = async (req, res) => {
  try {
    const { first_name, second_name, email, password, activation_key } = req.body;
    // Creating user
    const user = await User.create({ first_name, second_name, email, password, activation_key });
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).json({ users }); // Arrayni "users" nomli property ichida qaytaradi
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


export const getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (user) {
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { first_name, second_name, email, password, activation_key } = req.body;
    const user = await User.findByPk(req.params.id);
    if (user) {
      await user.update({ first_name, second_name, email, password, activation_key });
      res.status(200).json(user);
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (user) {
      await user.destroy();
      res.status(204).send();
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


// Secret key for JWT
const JWT_SECRET = 'your_secret_key'; // Uni xavfsiz saqlash kerak, muhit o'zgaruvchisiga joylashtirish tavsiya etiladi

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Foydalanuvchini topish
    const user = await User.findOne({ where: { email } });

    if (user && user.password === password) {
      // Token yaratish
      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
        expiresIn: '1h', // 1 soat amal qilish muddati
      });

      res.status(200).json({
        message: 'Login successful',
        token,
      });
    } else {
      res.status(401).json({ error: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};