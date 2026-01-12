import express from "express";
import RentRequest from "../models/RentRequest.js";
import Book from "../models/Book.js";
import Notification from "../models/Notification.js";

const router = express.Router();

// GET all rent requests
router.get("/", async (req, res) => {
  try {
    const requests = await RentRequest.find();
    res.json(requests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ACCEPT a rent request
router.patch("/accept/:id", async (req, res) => {
  try {
    const request = await RentRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    request.status = "accepted";
    await request.save();

    // mark book as rented
    const book = await Book.findById(request.bookId);
    if (book) {
      book.isRented = true;
      await book.save();
    }

    // send notification
    await Notification.create({
      userId: request.userId,
      bookId: request.bookId,
      message: `Your request for "${request.bookTitle}" has been accepted.`,
    });

    res.json({ request, book });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// REJECT a rent request
router.patch("/reject/:id", async (req, res) => {
  try {
    const request = await RentRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    request.status = "rejected";
    await request.save();

    // send notification
    await Notification.create({
      userId: request.userId,
      bookId: request.bookId,
      message: `Your request for "${request.bookTitle}" has been rejected.`,
    });

    res.json(request);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
