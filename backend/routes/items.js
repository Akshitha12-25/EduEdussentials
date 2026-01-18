const express = require('express');
const router = express.Router();
const multer = require('multer');
const Item = require('../models/Item');

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Upload folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  },
});
const upload = multer({ storage: storage });

// POST /api/items/add
router.post('/add', upload.single('image'), async (req, res) => {
  try {
    const { title, price, details, category, phone } = req.body;
    //const imagePath = req.file ? req.file.filename : "";
    const imagePath = req.file ? `/uploads/${req.file.filename}` : "";


    const newItem = new Item({
      title,
      price,
      details,
      category,
      phone,
      imageUrl: imagePath,   // ✅ correct field name
    });
    

    await newItem.save();
    res.status(201).json({ message: "Item added successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add item", error: err.message });
  }
});

// GET /api/items/all
router.get('/all', async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch items", error: err.message });
  }
});

module.exports = router;
