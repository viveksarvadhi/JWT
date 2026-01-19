const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Fake users (for learning)
const users = [
  {
    id: 1,
    email: "admin@gmail.com",
    password: bcrypt.hashSync("123456", 10),
    role: "admin"
  },
  {
    id: 2,
    email: "user@gmail.com",
    password: bcrypt.hashSync("123456", 10),
    role: "user"
  },
  {
    id: 3,
    email: "manager@gmail.com",
    password: bcrypt.hashSync("123456", 10),
    role: "manager"
  }
];

// LOGIN CONTROLLER
exports.login = async (req, res) => {
  // ✅ STEP 1: destructure from request body
  const { email, password } = req.body;

  // ✅ STEP 2: validate input
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  // ✅ STEP 3: find user
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // ✅ STEP 4: compare password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // ✅ STEP 5: generate JWT
  const token = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  // ✅ STEP 6: send token
  res.json({
    message: "Login successful",
    token
  });
};

// PROTECTED CONTROLLER
exports.protectedRoute = (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user
  });
};
