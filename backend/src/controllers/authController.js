import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "secret123";

// Signup (unchanged)
export const signup = async (req, res) => {
  const { email, password, name } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashedPassword, name });
    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(400).json({ error: "Email already exists" });
  }
};

// Login
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // ✅ SIMPLE ADMIN IF–ELSE (NO DB, NO BCRYPT)
    if (email === "admin@bookburrow.com" && password === "admin123") {
      const token = jwt.sign(
        { id: "admin", isAdmin: true },
        JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.json({
        token,
        user: {
          email,
          name: "Admin",
          isAdmin: true
        }
      });
    }

    // 👤 NORMAL USER (UNCHANGED)
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Incorrect password" });

    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        email: user.email,
        name: user.name,
        isAdmin: user.isAdmin
      }
    });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

