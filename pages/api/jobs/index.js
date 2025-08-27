import dbConnect from '@/lib/dbConnect';
import Job from '@/models/Job';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
  await dbConnect();

  const token = req.cookies.token;

  // Admin authentication for protected routes
  const adminRequired = ['POST', 'PUT', 'DELETE'];
  if (adminRequired.includes(req.method)) {
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    try { jwt.verify(token, process.env.JWT_SECRET); } 
    catch (err) { return res.status(401).json({ error: 'Invalid token' }); }
  }

  switch (req.method) {
    case 'GET':
      const { page = 1, limit = 12, type, search, location } = req.query;
      let query = {};
      if (type) query.type = type;
      if (search) query.title = { $regex: search, $options: 'i' };
      if (location) query.location = { $regex: location, $options: 'i' };

      const jobs = await Job.find(query)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(parseInt(limit));

      const total = await Job.countDocuments(query);
      const pages = Math.ceil(total / limit);

      return res.status(200).json({ success: true, data: jobs, pagination: { current: Number(page), pages, total } });

      case 'POST': {
        let data = req.body;
      
        // If body comes in as JSON string
        if (typeof data === 'string') {
          data = JSON.parse(data);
        }
      
        // Ensure skills is always an array
        if (typeof data.skills === 'string') {
          data.skills = data.skills.split(',').map(s => s.trim()).filter(Boolean);
        } else if (!Array.isArray(data.skills)) {
          // If skills is not an array or string, initialize as empty array
          data.skills = [];
        }
      
        const newJob = await Job.create(data);
        return res.status(201).json({ success: true, data: newJob });
      }
      
    default:
      return res.status(405).json({ error: 'Method not allowed' });
  }
}
