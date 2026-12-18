import mongoose from 'mongoose';

export const ISSUE_TYPES = [
  'Contaminated Water',
  'No Supply',
  'Pipe Leakage',
  'Low Pressure',
  'Other',
];

export const REPORT_STATUSES = ['Reported', 'In Progress', 'Resolved'];

const reportSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required.'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters long.'],
      maxlength: [150, 'Title must be at most 150 characters long.'],
    },
    issueType: {
      type: String,
      required: [true, 'Issue type is required.'],
      enum: {
        values: ISSUE_TYPES,
        message: 'Invalid issue type selected.',
      },
    },
    description: {
      type: String,
      required: [true, 'Description is required.'],
      trim: true,
      minlength: [15, 'Description must be at least 15 characters long.'],
      maxlength: [300, 'Description must be at most 300 characters long.'],
    },
    area: {
      type: String,
      required: [true, 'Area is required.'],
      trim: true,
      minlength: [2, 'Area must be at least 2 characters long.'],
      maxlength: [120, 'Area must be at most 120 characters long.'],
    },
    city: {
      type: String,
      required: [true, 'City is required.'],
      trim: true,
      minlength: [2, 'City must be at least 2 characters long.'],
      maxlength: [80, 'City must be at most 80 characters long.'],
    },
    status: {
      type: String,
      enum: {
        values: REPORT_STATUSES,
        message: 'Invalid status selected.',
      },
      default: 'Reported',
    },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    reporterName: {
      type: String,
      required: true,
      trim: true,
    },
    reporterEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    // YYYY-MM-DD display date string expected by the frontend
    date: {
      type: String,
      default: () => new Date().toISOString().slice(0, 10),
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        if (!ret.date && ret.createdAt) {
          ret.date = new Date(ret.createdAt).toISOString().slice(0, 10);
        }
        return ret;
      },
    },
  }
);

// Indexes for fast filtering and newest-first sorting
reportSchema.index({ status: 1 });
reportSchema.index({ issueType: 1 });
reportSchema.index({ city: 1 });
reportSchema.index({ createdAt: -1 });

const Report = mongoose.model('Report', reportSchema);
export default Report;
