const mongoose = require('mongoose');
const Category = require('../models/Category');


const createCategory = async (req, res) => {
    try {
        const category = await Category.create(req.body);
        res.status(201).json(category);
    } catch (err) {
        res.status(400).json({message: err.message});
    }
}

const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        res.status(200).json(categories);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

const getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.id)
        if (!category) {
            return res.status(404).json({message: 'Category not found'});
        }
        res.status(200).json(category);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

const updateCategory = async (req, res) => {
    try {
        const category = await Category.findByIdAndUpdate(req.params.id, req.body, {new: true, runValidators: true})
        if (!category) {
            return res.status(404).json({message: 'Category not found'});
        }
        res.status(200).json(category);
    } catch (err) {
        res.status(500).json({message: err.message});
    }
}

const deleteCategory = async (req, res) => {
    try{
        const category = await Category.findByIdAndDelete(req.params.id)
        if (!category) {
            return res.status(404).json({message: 'Category not found'});
        }
        res.status(200).json({message: 'Category has been deleted'});
    } catch(err){
        res.status(500).json({message: err.message});
    }
}

module.exports = {
    createCategory,
    getAllCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};
