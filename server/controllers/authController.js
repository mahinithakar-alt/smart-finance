const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', { expiresIn: '7d' });
};

exports.register = async (req, res) => {
  const { name, email, password, company, phone, address, gstin, businessType } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    return res.status(400).json({ message: 'User with this email already exists' });
  }

  const user = await User.create({
    name,
    email,
    password,
    company: company || '',
    phone: phone || '',
    address: address || '',
    gstin: gstin || '',
    businessType: businessType || '',
  });

  const token = generateToken(user.id);
  const userObj = user.toJSON();
  delete userObj.password;

  res.status(201).json({ token, user: userObj });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password required' });
  }

  const user = await User.findOne({ where: { email } });
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = generateToken(user.id);
  const userObj = user.toJSON();
  delete userObj.password;

  res.json({ token, user: userObj });
};

exports.getProfile = async (req, res) => {
  const user = await User.findByPk(req.user.id, { attributes: { exclude: ['password'] } });
  res.json(user);
};

exports.updateProfile = async (req, res) => {
  const user = await User.findByPk(req.user.id);
  const { name, email, company, phone, address, gstin, businessType, password } = req.body;

  if (name) user.name = name;
  if (email) user.email = email;
  if (company !== undefined) user.company = company;
  if (phone !== undefined) user.phone = phone;
  if (address !== undefined) user.address = address;
  if (gstin !== undefined) user.gstin = gstin;
  if (businessType !== undefined) user.businessType = businessType;
  if (password) user.password = password;

  await user.save();
  const userObj = user.toJSON();
  delete userObj.password;

  res.json(userObj);
};
