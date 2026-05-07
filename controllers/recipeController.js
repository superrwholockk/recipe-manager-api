const mongoose = require('mongoose');
const Recipe = require('../models/Recipe');

const createRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.create(req.body);
        res.status(201).json(recipe);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

const getAllRecipes = async (req, res) => {
    try {
        const {difficulty, isVegetarian, category, sort = "createdAt", order = "asc", page = 1, limit = 10} = req.query;
        let filter = {};

        if (difficulty) {
            filter.difficulty = difficulty;
        }
        if (isVegetarian !== undefined) {
            filter.isVegetarian = isVegetarian === "true";
        }

        if (category) {
            filter.category = category;
        }

        const recipes = await Recipe.find(filter)
            .sort({[sort]: order === "asc" ? 1 : -1})
            .skip(parseInt(limit) * (parseInt(page) - 1))
            .limit(parseInt(limit));
        res.status(200).json(recipes);

    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

const getRecipeById = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id).populate('category', 'name slug -_id');
        if (!recipe) {
            return res.status(404).json({message:"Recipe not found"});
        }
        res.status(200).json(recipe);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

const updateRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true});
        if (!recipe) {
            return res.status(404).json({message:"Recipe not found"});
        }
        res.status(200).json(recipe);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

const deleteRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findByIdAndDelete(req.params.id);
        if (!recipe) {
            return res.status(404).json({message:"Recipe not found"});
        }
        return res.status(200).json({message: "Recipe has been deleted"});
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

module.exports = {
    createRecipe,
    getAllRecipes,
    getRecipeById,
    updateRecipe,
    deleteRecipe
};
