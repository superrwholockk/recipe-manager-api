const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    slug: {
        type: String,
        unique: true,
        required: true
    },
    description: {
        type: String
    }
}, {timestamps: true});

categorySchema.pre('save', function (next) {
    // 'this' refers to the current document being saved
    if (this.name) {
        this.slug = this.name.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^\w-]/g,'')
    }
    next();
});

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;