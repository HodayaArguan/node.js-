const express = require('express');
const router = express.Router();
const { addRecipe, deleteRecipe, updateRecipe } = require('../controllers/recipeController');


const { checkAuth } = require('../middleware/authMiddleware'); 

router.post('/', checkAuth, addRecipe);
router.delete('/', checkAuth, deleteRecipe); 
router.put('/', checkAuth, updateRecipe);

module.exports = router;