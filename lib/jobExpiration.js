import dbConnect from './dbConnect';
import Job from '@/models/Job';

/**
 * Deletes expired jobs from the database
 * This function should be called periodically to clean up expired jobs
 */
export async function deleteExpiredJobs() {
  try {
    await dbConnect();
    
    // Find all jobs where expiresAt is in the past
    const currentDate = new Date();
    const result = await Job.deleteMany({ expiresAt: { $lt: currentDate } });
    
    console.log(`Deleted ${result.deletedCount} expired jobs`);
    return result.deletedCount;
  } catch (error) {
    console.error('Error deleting expired jobs:', error);
    throw error;
  }
}

/**
 * Sets the expiration date for a job
 * If no date is provided, defaults to 30 days from now
 */
export function calculateExpirationDate(specifiedDate = null) {
  if (specifiedDate) {
    return new Date(specifiedDate);
  }
  
  // Default to 30 days from now
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date;
}