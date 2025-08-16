const { createToken } = require('../middleware/auth');
const User = require('../models/user');



exports.register = async (req, res) => {
  const { username, email, password } = req.body;
  console.log(req.body);
  
  if (!username) {
    return res.status(400).json({ error: 'Username is required.' });
  }
  if (!password) {
    return res.status(400).json({ error: 'Password is required.' });
  }
  if (!email) {
    return res.status(400).json({ error: 'Email is required.' });
  }

  try {
    

    
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ error: 'Email already exists' });
    }

    
    const user = new User({ username, email, password });
    await user.save();

    const token = createToken(user);
    res.status(201).json({ token, message: 'User registered successfully' });
  } catch (err) {
    
    res.status(500).json({ error: 'Internal server error' });
    console.error(err); 
  }
};



exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = createToken(user);
    res.json({ token, role: user.role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.me = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
