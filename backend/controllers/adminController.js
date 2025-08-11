const User = require('../models/user');
const Product = require('../models/product');
const Tree = require('../models/tree');
const Transaction = require('../models/transaction');
const TokenBalance = require('../models/tokenBalance');
const bcrypt = require('bcryptjs');


// @desc    Get dashboard overview
// @route   GET /api/admin/overview
// @access  Private/Admin
exports.getOverview = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalTrees = await Tree.countDocuments();
    const totalTransactions = await Transaction.countDocuments();

    const recentTransactions = await Transaction.find()
      .sort('-createdAt')
      .limit(5)
      .populate('user', 'name email');

    const recentTrees = await Tree.find()
      .sort('-createdAt')
      .limit(5)
      .populate('farmer', 'name');

    const recentProducts = await Product.find()
      .sort('-createdAt')
      .limit(5)
      .populate('seller', 'name');

    res.json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalProducts,
          totalTrees,
          totalTransactions
        },
        recent: {
          transactions: recentTransactions,
          trees: recentTrees,
          products: recentProducts
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .populate('adoptedTrees')
      .populate('orders');

    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
exports.updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!['user', 'admin', 'farmer'].includes(role)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid role'
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get all products
// @route   GET /api/admin/products
// @access  Private/Admin
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate('seller', 'name email')
      .populate('reviews.user', 'name');

    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get all trees
// @route   GET /api/admin/trees
// @access  Private/Admin
exports.getTrees = async (req, res) => {
  try {
    const trees = await Tree.find()
      .populate('farmer', 'name email')
      .populate('adopters', 'name');

    res.json({
      success: true,
      count: trees.length,
      data: trees
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get all transactions
// @route   GET /api/admin/transactions
// @access  Private/Admin
exports.getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .populate('user', 'name email')
      .populate('items.item');

    res.json({
      success: true,
      count: transactions.length,
      data: transactions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get token balances
// @route   GET /api/admin/token-balances
// @access  Private/Admin
exports.getTokenBalances = async (req, res) => {
  try {
    const tokenBalances = await TokenBalance.find()
      .populate('user', 'name email');

    res.json({
      success: true,
      count: tokenBalances.length,
      data: tokenBalances
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
}; 

// @desc    Create a new user (admin only)
// @route   POST /api/admin/users
// @access  Private/Admin
exports.createUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ success: false, error: 'User already exists' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, role });
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// @desc    Delete a user by ID
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
exports.deleteUser = async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};


// @desc    Add a new product
// @route   POST /api/admin/products
// @access  Private/Admin
exports.addProduct = async (req, res) => {
  try {
    const { name, description, price, category, availableQty, inStock, images } = req.body;
    console.log('Incoming Product:', req.body); // 🔍 Debug log

    if (!name || !description || !price || !category) {
      return res.status(400).json({ success: false, message: 'Name, description, price, and category are required' });
    }

    const newProduct = new Product({
      name,
      description,
      price,
      category,
      availableQty: availableQty ?? 0,
      inStock: typeof inStock === 'boolean' ? inStock : true,
      images: images ?? []
    });

    await newProduct.save();

    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }

    console.error('🔥 Server error:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Update an existing product
// @route   PUT /api/admin/products/:id
// @access  Private/Admin
exports.updateProduct = async (req, res) => {
  try {
    const { name, category, price, availableQty, inStock } = req.body;
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { name, category, price, availableQty, inStock },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({ success: true, data: updatedProduct });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};


  // @desc    Get all products
  // @route   GET /api/admin/products
  // @access  Private/Admin 
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({ success: true, data: products });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

//  @desc    Delete product by ID
//  @route   DELETE /api/admin/products/:id
//  @access  Private/Admin
exports.deleteProduct = async (req,res) => {
  try {
    const { id } = req.params;

    const deleted = await Product.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({ success: true, message: 'Product deleted successfully' });
  } catch (err) {
    console.error('Error deleting product:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};


// @desc    Get all trees
// @route   GET /api/admin/trees
// @access  Private/Admin
exports.getAllTrees = async (req, res) => {
  try {
    const trees = await Tree.find().populate('farmer', 'name email');
    res.status(200).json({ success: true, trees });
  } catch (error) {
    console.error('Error fetching trees:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc Add a new tree
exports.addTree = async (req, res) => {
  try {
    const { name, location, adopters, maxAdopters, status } = req.body;

    if (!name || !location || adopters == null || maxAdopters == null || !status) {
      return res.status(400).json({ success: false, message: 'Please fill all required fields' });
    }

    const newTree = await Tree.create({
      name,
      location,
      adopters,
      maxAdopters,
      status,
    });

    res.status(201).json({ success: true, data: newTree });
  } catch (error) {
    console.error('Error creating tree:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
