const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const ErrorResponse = require('../utils/errorResponse');

exports.register = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return next(new ErrorResponse('User already exists', 400));
    }

    const user = await User.create({
      email,
      password, // In a real app, hash password using bcrypt in Mongoose pre-save hook
      role
    });

    res.status(201).json({
      success: true,
      token: generateToken(user._id, user.role),
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(new ErrorResponse('Please provide an email and password', 400));
    }

    const user = await User.findOne({ email });

    // Normally compare hashed password
    if (!user || user.password !== password) {
      return next(new ErrorResponse('Invalid credentials', 401));
    }

    res.status(200).json({
      success: true,
      token: generateToken(user._id, user.role),
    });
  } catch (error) {
    next(error);
  }
};
