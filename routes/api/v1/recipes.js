const express = require('express');
const router = express.Router();
const recipes = require('../../../data/recipes.json');


// Get 
router.get('/', (req, res) => {
    const Recipes = recipes.map(recipe => {
        return {
            id: recipe.id,
            title : recipe.title,
            image: recipe.image,
            prepTime: recipe.prepTime,
            difficulty: recipe.difficulty,
        };
    });
    res.json(Recipes);
});

//Post
router.post('/recipe/add', (req, res) => {
    const NewRecipe = req.body;
    NewRecipe.id = recipes.length + 1;

    recipes.push(NewRecipe);
    const addedRecipe = NewRecipe;
    res.json(addedRecipe);
});
// Get by id
router.get('/recipe/:id', (req, res) => {
    const RecipeId = parseInt(req.params.id, 10);
    const Result = recipes.find(recipe => recipe.id === RecipeId);
    if (Result) {
        res.json(Result);
    } 
    else {
        res.status(404).json({ message: 'Recipe not found' });
    }
});

module.exports = router;