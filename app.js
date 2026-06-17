const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const path = require('path');
const orderRoutes = require('./routes/orderRoutes');
const Product = require('./models/productModel');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/online_shop';
mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    const productCount = await Product.countDocuments();
    if (productCount === 0) {
      await Product.insertMany([
        {
          "productName": "Wireless Mouse",
          "category": "Electronics",
          "stockStatus": "in_stock",
          "unitPrice": 250000,
          "tags": ["bestseller", "wireless", "accessory"]
        },
        {
          "productName": "Mechanical Keyboard",
          "category": "Electronics",
          "stockStatus": "in_stock",
          "unitPrice": 1200000,
          "tags": ["keyboard", "gaming"]
        }
      ]);
      console.log('Dummy products inserted');
    }
  })
  .catch(err => console.error(err));

app.use('/orders', orderRoutes);

app.get('/', (req, res) => {
  res.redirect('/orders');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
