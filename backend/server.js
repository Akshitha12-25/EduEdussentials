const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const itemsRoutes = require('./routes/items');   // <-- new line
const cors = require('cors');
const cartRoutes = require('./routes/cartRoutes'); // Add this at the top


dotenv.config();
const app = express();

// Connect Database
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
const path = require('path');

// To serve images from the uploads folder
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));


// Routes
app.use('/api', authRoutes);
app.use('/api/items', itemsRoutes);    // <-- new line
app.use('/api/cart', cartRoutes); // Add this with other routes

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
