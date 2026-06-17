const Order = require('../models/orderModel');
const Product = require('../models/productModel');

exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.render('order', { orders });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getCreateOrder = async (req, res) => {
  try {
    const products = await Product.find({ stockStatus: 'in_stock' });
    res.render('createOrder', { products, error: null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.postCreateOrder = async (req, res) => {
  try {
    const { customerName, productName, quantity, orderDate } = req.body;
    const product = await Product.findOne({ productName });
    if (!product) {
        const products = await Product.find({ stockStatus: 'in_stock' });
        return res.render('createOrder', { products, error: 'Product does not exist. Please enter a valid product.' });
    }
    
    const qty = parseInt(quantity);
    const totalPrice = product.unitPrice * qty;
    
    const newOrder = new Order({
      customerName,
      productName: product.productName,
      quantity: qty,
      orderDate: new Date(orderDate),
      totalPrice
    });
    
    await newOrder.save();
    res.redirect('/orders');
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.getUpdateOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    const products = await Product.find({ stockStatus: 'in_stock' });
    if (!order) return res.status(404).send("Order not found");
    res.render('updateOrder', { order, products, error: null });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.postUpdateOrder = async (req, res) => {
  try {
    const { customerName, productName, quantity, orderDate } = req.body;
    const product = await Product.findOne({ productName });
    
    if (!product) {
        const order = await Order.findById(req.params.id);
        const products = await Product.find({ stockStatus: 'in_stock' });
        return res.render('updateOrder', { order, products, error: 'Product does not exist. Please enter a valid product.' });
    }
    
    const qty = parseInt(quantity);
    const totalPrice = product.unitPrice * qty;
    
    await Order.findByIdAndUpdate(req.params.id, {
      customerName,
      productName: product.productName,
      quantity: qty,
      orderDate: new Date(orderDate),
      totalPrice
    });
    
    res.redirect('/orders');
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.redirect('/orders');
  } catch (err) {
    res.status(500).send(err.message);
  }
};
