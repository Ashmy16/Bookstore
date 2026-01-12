const BookSchema = new mongoose.Schema({
    title: String,
    author: String,
    year: String,
    genre: String,
    isbn: String,
    description: String,
    cover: String,
    isRented: { type: Boolean, default: false },
  });
  
  export default mongoose.model("Book", BookSchema);
  