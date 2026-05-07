var express = require('express');
var router = express.Router();

const {
    createRecipe,
    getAllRecipes,
    getRecipeById,
    updateRecipe,
    deleteRecipe
}=require('../controllers/recipeController')

/* GET home page. */
router.post('/',  createRecipe);
router.get('/',  getAllRecipes);
router.get('/:id',  getRecipeById);
router.put('/:id',  updateRecipe);
router.delete('/:id',  deleteRecipe);

module.exports = router;