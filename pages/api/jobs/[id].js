import dbConnect from '@/lib/dbConnect';
import Job from '@/models/Job';
import jwt from 'jsonwebtoken';

export default async function handler(req, res) {
  const {
    query: { id },
    method,
  } = req;

  // ✅ Connect to DB
  await dbConnect();

  const token = req.cookies.token;

  // ✅ Require admin authentication for PUT & DELETE
  const adminRequired = ['PUT', 'DELETE'];
  if (adminRequired.includes(method)) {
    if (!token) return res.status(401).json({ error: 'Unauthorized' });

    try {
      jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ error: 'Invalid token' });
    }
  }

  switch (method) {
    // ✅ GET SINGLE JOB
    case 'GET':
      try {
        const job = await Job.findById(id);
        if (!job) {
          return res
            .status(404)
            .json({ success: false, error: 'Job not found' });
        }
        res.status(200).json({ success: true, data: job });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;

    // ✅ UPDATE JOB
    case 'PUT':
      try {
        // ✅ Parse body in case it comes as a string
        const data = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;

        // Ensure skills is always an array
        if (typeof data.skills === 'string') {
          data.skills = data.skills.split(',').map(s => s.trim()).filter(Boolean);
        } else if (!Array.isArray(data.skills)) {
          // If skills is not an array or string, initialize as empty array
          data.skills = [];
        }

        console.log('Update Payload:', data); // 🔹 Debugging line

        const job = await Job.findByIdAndUpdate(id, data, {
          new: true,
          runValidators: true,
        });

        if (!job) {
          return res
            .status(404)
            .json({ success: false, error: 'Job not found' });
        }

        res.status(200).json({ success: true, data: job });
      } catch (error) {
        console.error('PUT Error:', error);
        res.status(400).json({ success: false, error: error.message });
      }
      break;

    // ✅ DELETE JOB
    case 'DELETE':
      try {
        const deletedJob = await Job.deleteOne({ _id: id });

        if (!deletedJob.deletedCount) {
          return res
            .status(404)
            .json({ success: false, error: 'Job not found' });
        }

        res.status(200).json({ success: true, data: {} });
      } catch (error) {
        res.status(400).json({ success: false, error: error.message });
      }
      break;

    default:
      res.status(400).json({ success: false, error: 'Method not allowed' });
      break;
  }
}
