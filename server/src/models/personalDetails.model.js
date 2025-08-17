import mongoose from "mongoose";

const personalDetailsSchema = new mongoose.Schema(
  {
    fatherName: {
      type: String,
      trim: true,
    },
    motherName: {
      type: String,
      trim: true,
    },
    address: {
      street: { type: String, trim: true },
      city: { type: String, trim: true },
      state: { type: String, trim: true },
      postalCode: { type: String, trim: true },
      country: { type: String, trim: true },
    },
    hobbies: [
      {
        type: String,
        trim: true,
      },
    ],
    bloodGroup: {
      type: String,
      enum: [
        "A+",
        "A-",
        "B+",
        "B-",
        "O+",
        "O-",
        "AB+",
        "AB-",
        "Unknown",
      ],
      default: "Unknown",
    },
    dob: {
      type: Date,
    },
    academicHistory: [
      {
        level: {
          type: String,
          enum: ["10th", "12th", "Diploma", "Graduation", "Post-Graduation", "Other"],
          required: true,
        },
        institution: { type: String, trim: true },
        boardOrUniversity: { type: String, trim: true },
        yearOfPassing: { type: Number },
        marksObtained: { type: Number, min: 0 },
        subjects: [{ type: String, trim: true }],
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("PersonalDetails", personalDetailsSchema);
