const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    ingredients: [String],
    instructions: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.models.Recipe || mongoose.model('Recipe', recipeSchema);
