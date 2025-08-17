import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false,
    },

    role: {
      type: String,
      enum: ["student", "faculty", "principal", "admin"],
      default: "student",
      index: true,
    },

    name: { type: String, required: true, index: true },
    avatarUrl: String,

    regNo: {
      type: String,
      unique: true, 
      index: true, 
      trim: true,
    },
    section: { type: String, sparse: true, index: true },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      sparse: true,
      index: true,
    },
    
    department: { type: String, sparse: true, index: true },

    passIn: { type: Number, sparse: true, index: true }, 
    passOut: { type: Number, sparse: true, index: true }, 


    personalDetailsId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PersonalDetails",
    },

    isActive: { type: Boolean, default: true, index: true },
    lastLogin: { type: Date, index: true },

    meta: {
      type: Map,
      of: mongoose.Schema.Types.Mixed,
    },
  },
  { timestamps: true, minimize: true }
);

userSchema.index({ role: 1, section: 1 });
userSchema.index({ role: 1, department: 1 });
userSchema.index({ isActive: 1, lastLogin: -1 });

export default mongoose.model("User", userSchema);
