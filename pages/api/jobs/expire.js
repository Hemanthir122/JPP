import dbConnect from '@/lib/dbConnect';
import { deleteExpiredJobs } from '@/lib/jobExpiration';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
  await dbConnect();

  // This endpoint should only be accessible to admins
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  
  try { 
    jwt.verify(token, process.env.JWT_SECRET); 
  } catch (err) { 
    return res.status(401).json({ error: 'Invalid token' }); 
  }

  if (req.method === 'POST') {
    try {
      const deletedCount = await deleteExpiredJobs();
      return res.status(200).json({ 
        success: true, 
        message: `Successfully deleted ${deletedCount} expired jobs` 
      });
    } catch (error) {
      console.error('Error in expire jobs endpoint:', error);
      return res.status(500).json({ 
        success: false, 
        error: 'Failed to delete expired jobs' 
      });
    }
  } else {
    return res.status(405).json({ error: 'Method not allowed' });
  }
}