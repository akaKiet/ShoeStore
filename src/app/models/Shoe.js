const mongoose = require('mongoose');
const slug = require('mongoose-slug-updater');
const Schema = mongoose.Schema;
const mongooseDelete = require('mongoose-delete')

const Shoe = new Schema(
    {
        name: { type: String, required: true },
        description: { type: String },
        image: { type: String },
        price: { type: String },
        color: { type: String },
        brand: { type: String },
        year: { type: String },
        slug: { type: String, slug: 'name', unique: true },
    },
    {
        timestamps: true,
    }
)

// Add plugin
mongoose.plugin(slug)
Shoe.plugin(mongooseDelete, { 
    deletedAt: true,
    overrideMethods: 'all'})

module.exports = mongoose.model('Shoe', Shoe)