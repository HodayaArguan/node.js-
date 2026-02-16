require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

// ייבוא הראוטרים
const authRoutes = require('./routes/authRoutes');
const recipeRoutes = require('./routes/recipeRoutes');

// ייבוא ה-ErrorHandler מהמקום הנכון
const { ErrorHandler } = require('./middleware/authMiddleware');

const app = express();

// 1. מידלוור לקריאת JSON (חייב להיות ראשון)
app.use(express.json());

// 2. הגדרת הנתיבים (Routes)
app.use('/api/auth', authRoutes);
app.use('/recipes', recipeRoutes);

// 3. מידלוור לטיפול בשגיאות (חייב להיות בסוף, אחרי הראוטים)
app.use(ErrorHandler);

// חיבור למסד הנתונים והרצת השרת
const dbURI = 'mongodb+srv://hodaya1286_db_user:BftMw47lKr1iDzH1@clusterhodaya.ufsllqb.mongodb.net/?appName=ClusterHodaya';

mongoose.connect(dbURI)
  .then(() => {
    console.log("Connected to MongoDB!");
    app.listen(8000, () => {
      console.log("Server is running on port 8000");
    });
  })
  .catch((err) => console.log("Connection error:", err));