import mongoose from "mongoose";

const portfolioSchema = mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    image: { type: String },
    link: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Portfolio", portfolioSchema);
