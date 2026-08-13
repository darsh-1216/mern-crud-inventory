const authService = require('../services/authService');

const signup = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const userData = await authService.registerCustomer({ name, email, password });
    res.status(201).json(userData);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const userData = await authService.loginUser({ email, password });
    res.json(userData);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    const user = await authService.getUserProfile(req.user._id);
    res.json(user);
  } catch (error) {
    res.status(error.statusCode || 500);
    next(error);
  }
};

module.exports = {
  signup,
  login,
  getMe,
};
