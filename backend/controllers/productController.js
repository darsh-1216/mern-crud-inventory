const productService = require('../services/productService');

const getProducts = async (req, res, next) => {
  try {
    const products = await productService.getAllProducts();
    res.json(products);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await productService.getProductById(req.params.id);
    res.json(product);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const product = await productService.createProduct(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const product = await productService.updateProduct(req.params.id, req.body);
    res.json(product);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const result = await productService.deleteProduct(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
};

const restockProduct = async (req, res, next) => {
  try {
    const { amount } = req.body;
    const product = await productService.restockProduct(req.params.id, amount);
    res.json(product);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
};

const seedProducts = async (req, res, next) => {
  try {
    const products = await productService.seedProducts();
    res.status(201).json(products);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  restockProduct,
  seedProducts,
};
