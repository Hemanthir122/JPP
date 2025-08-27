import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    maxlength: [60, 'Company name cannot be more than 60 characters']
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true,
    maxlength: [60, 'Location cannot be more than 60 characters']
  },
  salary: {
    type: String,
    trim: true,
    maxlength: [50, 'Salary cannot be more than 50 characters']
  },
  type: {
    type: String,
    required: [true, 'Job type is required'],
    enum: {
      values: ['Full-time', 'Internship', 'Walk-in', 'Referral'],
      message: 'Please select a valid job type'
    }
  },
  description: {
    type: String,
    required: [true, 'Job description is required'],
    trim: true,
    maxlength: [2000, 'Description cannot be more than 2000 characters']
  },
  applyLink: {
    type: String,
    required: [true, 'Apply link is required'],
    trim: true
  },
  skills: {
    type: [String],
    required: true,
    validate: {
      validator: function (arr) {
        return arr.length > 0;
      },
      message: 'Please provide at least one skill'
    }
  },
  
  experience: {
    type: String,
    required: [true, 'Experience level is required'],
    enum: {
      values: ['Fresher', '1-2 years', '3-5 years', '5+ years'],
      message: 'Please select a valid experience level'
    }
  },
  
  featured: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date,
    default: function() {
      // Default to 30 days from creation if not specified
      const date = new Date();
      date.setDate(date.getDate() + 30);
      return date;
    }
  }
}, {
  timestamps: true
});

// Create index for better search performance
JobSchema.index({ title: 'text', company: 'text', location: 'text' });
JobSchema.index({ type: 1, createdAt: -1 });

export default mongoose.models.Job || mongoose.model('Job', JobSchema);