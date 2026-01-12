import mongoose from "mongoose";

const rentRequestSchema = new mongoose.Schema(
  {
    bookId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Book",
      required: true,
    },
    bookTitle: {
      type: String,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    userName: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      default: "pending",
    },
    
  },
  { timestamps: true }
);


export default mongoose.model("RentRequest", rentRequestSchema);

