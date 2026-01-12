import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import rentRoutes from "./routes/rent.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", rentRoutes);

// ================= MONGODB CONNECTION =================
mongoose
  .connect(
    "mongodb+srv://zainabnizar:zainaa@cluster0.xhts4kx.mongodb.net/bookstore=Cluster0"
  )
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ MongoDB error:", err));

// ================= SCHEMAS =================
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  phone: String,
  education: String,
  age: Number,
  place: String,
});
const User = mongoose.model("User", userSchema);

const adminSchema = new mongoose.Schema({
  email: String,
  password: String,
});
const Admin = mongoose.model("Admin", adminSchema);

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  year: Number,
  genre: String,
  isbn: String,
  cover: String,
  description: String,
  isRented: { type: Boolean, default: false }, // 🆕 TRACKS RENTAL STATUS
});
const Book = mongoose.model("Book", bookSchema);

const commentSchema = new mongoose.Schema({
  text: { type: String, required: true, trim: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  userName: { type: String, required: true },
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book", required: true }
}, { timestamps: true });
const Comment = mongoose.model("Comment", commentSchema);

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  read: { type: Boolean, default: false },
});
const Notification = mongoose.model("Notification", notificationSchema);

// ================= CREATE DEFAULT ADMIN =================
const createDefaultAdmin = async () => {
  const adminEmail = "admin@bookburrow.com";
  const adminPassword = "admin123";
  const exists = await Admin.findOne({ email: adminEmail });
  if (!exists) {
    const hashed = await bcrypt.hash(adminPassword, 10);
    await new Admin({ email: adminEmail, password: hashed }).save();
    console.log("✅ Default admin created");
  }
};
createDefaultAdmin();

// ================= USER ROUTES =================
app.post("/api/signup", async (req, res) => {
  try {
    const { name, email, password, phone, education, age, place } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await new User({ 
      name, email, password: hashed, phone, education, age, place 
    }).save();

    res.json({
      message: "Signup successful",
      user: { 
        id: user._id, name: user.name, email: user.email, 
        phone: user.phone, education: user.education, age: user.age, place: user.place 
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Signup failed" });
  }
});

app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    res.json({
      message: "Login successful",
      user: { 
        id: user._id, name: user.name, email: user.email, 
        phone: user.phone, education: user.education, age: user.age, place: user.place 
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
});

app.put("/api/profile/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({
      message: "Profile updated",
      user: { 
        id: user._id, name: user.name, email: user.email, 
        phone: user.phone, education: user.education, age: user.age, place: user.place 
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update failed" });
  }
});

// ================= ADMIN ROUTES =================
app.post("/api/admin/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(400).json({ message: "Invalid admin" });

    const match = await bcrypt.compare(password, admin.password);
    if (!match) return res.status(400).json({ message: "Invalid admin" });

    res.json({ message: "Admin login successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Admin login failed" });
  }
});

// ================= BOOK ROUTES =================
app.post("/api/books", async (req, res) => {
  try {
    const newBook = await new Book(req.body).save();
    res.status(201).json(newBook);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to add book" });
  }
});

app.get("/api/books", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch books" });
  }
});

// ================= COMMENT ROUTES =================
app.get("/api/books/:id/comments", async (req, res) => {
  try {
    const comments = await Comment.find({ bookId: req.params.id })
      .populate("userId", "name")
      .sort({ createdAt: -1 })
      .lean();
    res.json(comments);
  } catch (error) {
    console.error("Error fetching comments:", error);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/api/books/:id/comments", async (req, res) => {
  try {
    const { text, userId, userName } = req.body;
    const newComment = new Comment({
      text, userId, userName, bookId: req.params.id
    });
    await newComment.save();
    
    const populatedComment = await Comment.findById(newComment._id)
      .populate("userId", "name")
      .lean();
    
    res.status(201).json(populatedComment);
  } catch (error) {
    console.error("Error adding comment:", error);
    res.status(500).json({ message: "Failed to add comment" });
  }
});

app.delete("/api/books/:bookId/comments/:commentId", async (req, res) => {
  try {
    const { bookId, commentId } = req.params;
    const { userId } = req.body;
    
    console.log("🗑️ DELETE REQUEST:", { bookId, commentId, userId });

    const comment = await Comment.findOne({ _id: commentId, bookId })
      .populate("userId", "_id");

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    const commentOwnerId = comment.userId._id.toString();
    if (userId !== commentOwnerId) {
      return res.status(403).json({ message: "You can only delete your own comments" });
    }

    await Comment.findByIdAndDelete(commentId);
    res.json({ message: "Comment deleted successfully" });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ message: "Failed to delete comment" });
  }
});

// ================= 🆕 RENT & RETURN BOOK ROUTES =================
app.post("/api/rent", async (req, res) => {
  try {
    const { bookId, bookTitle, userId, userName } = req.body;
    
    console.log("📚 Rent request:", { bookId, bookTitle, userId });
    
    // Check if book exists and is available
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    
    if (book.isRented) {
      return res.status(400).json({ message: "Book is already rented" });
    }
    
    // Mark book as rented
    book.isRented = true;
    await book.save();
    
    // Create notification
    const notification = new Notification({
      userId,
      bookId,
      message: `Rent request for "${bookTitle}" sent successfully!`
    });
    await notification.save();
    
    res.json({ 
      message: "Rent request sent successfully",
      book: { id: book._id, title: bookTitle, isRented: true }
    });
  } catch (err) {
    console.error("Rent error:", err);
    res.status(500).json({ message: "Failed to process rent request" });
  }
});

// 🔥 BOOK RETURN ROUTE
app.post("/api/return", async (req, res) => {
  try {
    const { bookId, bookTitle, userId, userName } = req.body;
    
    console.log("🔄 Return request:", { bookId, bookTitle, userId });
    
    // Check if book exists
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }
    
    // Only allow return if book was rented
    if (!book.isRented) {
      return res.status(400).json({ message: "Book is not rented" });
    }
    
    // Mark book as available again
    book.isRented = false;
    await book.save();
    
    // Create return notification
    const notification = new Notification({
      userId,
      bookId,
      message: `You successfully returned "${bookTitle}"!`
    });
    await notification.save();
    
    res.json({ 
      message: "Book returned successfully!",
      book: { id: book._id, title: bookTitle, isRented: false }
    });
  } catch (err) {
    console.error("Return error:", err);
    res.status(500).json({ message: "Failed to return book" });
  }
});

// ================= OTHER BOOK ROUTES =================
app.patch("/api/books/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book updated successfully", book });
  } catch (err) {
    res.status(500).json({ message: "Failed to update book" });
  }
});

app.put("/api/books/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book updated successfully", book });
  } catch (err) {
    res.status(500).json({ message: "Failed to update book" });
  }
});

app.post("/api/books/bulk", async (req, res) => {
  try {
    const books = req.body;
    const inserted = await Book.insertMany(books);
    res.status(201).json({ message: "Books added successfully", books: inserted });
  } catch (err) {
    res.status(500).json({ message: "Failed to add books" });
  }
});

app.delete("/api/books/all", async (req, res) => {
  try {
    await Book.deleteMany({});
    res.json({ message: "All books deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete books" });
  }
});

// ================= ADMIN DASHBOARD =================
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

app.delete("/api/books/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete book" });
  }
});

app.delete("/api/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete user" });
  }
});

// ================= NOTIFICATION ROUTES =================
app.post("/api/notifications", async (req, res) => {
  try {
    const notification = new Notification(req.body);
    await notification.save();
    res.status(201).json(notification);
  } catch (err) {
    res.status(500).json({ message: "Failed to create notification" });
  }
});

app.get("/api/notifications/:userId", async (req, res) => {
  try {
    const notifications = await Notification.find({ userId: req.params.userId });
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch notifications" });
  }
});

// ================= START SERVER =================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));