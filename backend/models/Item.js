const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  details: { type: String, required: true },
  category: { type: String, enum: ['Book', 'Stationery'], required: true },
  phone: { type: String, required: true },
  imageUrl: { type: String, required: true },
}, { timestamps: true });

const Item = mongoose.model('Item', itemSchema);

module.exports = Item;
