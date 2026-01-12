import express from "express";
import RentRequest from "../models/RentRequest.js";

const router = express.Router();

router.post("/rent", async (req, res) => {
  try {
    const request = new RentRequest(req.body);
    await request.save();
    res.status(201).json({ message: "Request saved" });
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get("/rent", async (req, res) => {
  try {
    const requests = await RentRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json(err);
  }
});

// ADD THIS PATCH ROUTE - YOUR MISSING PIECE!
router.patch("/rent/:id", async (req, res) => {
  try {
    const request = await RentRequest.findByIdAndUpdate(
      req.params.id, 
      { status: req.body.status }, 
      { new: true }
    );
    res.json(request);
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;