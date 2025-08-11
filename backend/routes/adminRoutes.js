const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.get('/overview', adminController.getOverview);
router.get('/users', adminController.getUsers); 

// ------------------------- Users -------------------------
// POST /api/admin/users
router.post('/users', adminController.createUser);
router.put('/users/:id/role', adminController.updateUserRole);
router.delete('/users/:id', adminController.deleteUser);

// ------------------------- Product -------------------------
// @desc    Create new product
// @route   POST /api/admin/products
// @access  Private/Admin
router.post('/products', adminController.addProduct);

// Update product by ID
// @route   PUT /api/admin/products/:id
// @access  Private/Admin
router.put('/products/:id', adminController.updateProduct);

// Get all products
// @route   GET /api/admin/products
// @access  Private/Admin
router.get('/products', adminController.getAllProducts);

// Delete product by ID
// @route   DELETE /api/admin/products/:id
// @access  Private/Admin
router.delete('/products/:id', adminController.deleteProduct);


// ------------------------- Trees -------------------------

// @route   GET /api/admin/trees
// @desc    Get all trees for admin panel
// @access  Private/Admin
router.get('/trees', adminController.getAllTrees);

// @route   POST /api/admin/trees
// @desc    Add a new tree
// @access  Private/Admin
router.post('/trees', adminController.addTree);


module.exports = router;
