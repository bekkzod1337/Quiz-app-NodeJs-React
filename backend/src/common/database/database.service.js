import { Sequelize, DataTypes } from 'sequelize';

// Initialize Sequelize
const sequelize = new Sequelize('postgres', 'postgres', '123456', {
  host: '127.0.0.1',
  dialect: 'postgres',
});

// Define User Model
export const User = sequelize.define('user', {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true, 
    autoIncrement: true 
  },
  first_name: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  second_name: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  email: { 
    type: DataTypes.STRING, 
    allowNull: false, 
    unique: true
  },
  password: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  created_at: { 
    type: DataTypes.DATE, 
    allowNull: false, 
    defaultValue: Sequelize.NOW 
  },
});

// Define Category Model
export const Category = sequelize.define('category', {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true, 
    autoIncrement: true 
  },
  name: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  created_at: { 
    type: DataTypes.DATE, 
    allowNull: false, 
    defaultValue: Sequelize.NOW 
  },
});

// Define Test Model
export const Test = sequelize.define('test', {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true, 
    autoIncrement: true 
  },
  author_id: { 
    type: DataTypes.INTEGER, 
    allowNull: false, 
    references: {
      model: User,
      key: 'id'
    }
  },
  category_id: { 
    type: DataTypes.INTEGER, 
    allowNull: false,
    references: {
      model: Category,
      key: 'id'
    }
  },
  question: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  option_a: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  option_b: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  option_c: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  option_d: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  correct_answer: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  created_at: { 
    type: DataTypes.DATE, 
    allowNull: false, 
    defaultValue: Sequelize.NOW 
  },
});

// Define Associations
User.hasMany(Test, { foreignKey: 'author_id' });
Test.belongsTo(User, { foreignKey: 'author_id' });

Category.hasMany(Test, { foreignKey: 'category_id', as: 'tests' });
Test.belongsTo(Category, { foreignKey: 'category_id', as: 'categoryDetails' });

// Sync Database
export async function initDatabase() {
  try {
    // Test the connection
    await sequelize.authenticate();
    console.log("Database connection established successfully.");

    // Sync all models
    await sequelize.sync({ alter: true });  // Use { force: true } to drop and recreate tables
    console.log("All models were synchronized successfully.");
  } catch (error) {
    console.error("Unable to connect to  the database:", error);
    throw error;
  }
}
