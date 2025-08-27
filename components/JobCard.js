import Link from 'next/link';
import { Calendar, MapPin, Building, Clock, Briefcase } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function JobCard({ job }) {
  const getTypeColor = (type) => {
    const colors = {
      'Full-time': 'bg-gradient-to-r from-blue-500 to-blue-600 text-white',
      'Internship': 'bg-gradient-to-r from-green-500 to-green-600 text-white',
      'Walk-in': 'bg-gradient-to-r from-purple-500 to-purple-600 text-white',
      'Referral': 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
    };
    return colors[type] || 'bg-gray-200 text-gray-800';
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border border-gray-100 p-6 group relative overflow-hidden">
      {/* Badge */}
      <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${getTypeColor(job.type)}`}>
        <Briefcase className="inline h-3 w-3 mr-1" /> {job.type}
      </span>

      {/* Header */}
      <div className="mb-4">
        <h3 className="text-2xl font-extrabold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
          {job.title}
        </h3>
        <div className="flex items-center mt-2">
          <Building className="h-4 w-4 mr-2 text-blue-500" />
          <span className="font-semibold text-indigo-700">{job.company}</span>
        </div>
      </div>

      {/* Job Details */}
      <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
        <div className="flex items-center text-gray-700">
          <MapPin className="h-4 w-4 mr-2 text-pink-500" />
          <span className="capitalize font-medium text-pink-600">{job.location}</span>
        </div>
        {job.salary && (
          <div className="flex items-center">
           
            <span className="font-semibold text-green-700">₹{job.salary}</span>
          </div>
        )}
      </div>

      {/* Experience Section */}
      {job.experience && (
        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 border border-yellow-200 rounded-lg p-3 mb-4 flex items-center">
          <Clock className="h-4 w-4 mr-2 text-yellow-600" />
          <span className="font-medium text-yellow-800">Experience: {job.experience}</span>
        </div>
      )}

      {/* Posted Date */}
      <div className="flex items-center text-sm text-gray-600 mb-5">
        <Calendar className="h-4 w-4 mr-2 text-purple-500" />
        <span className="text-purple-700">
          Posted {formatDistanceToNow(new Date(job.createdAt))} ago
        </span>
      </div>

      {/* Skills */}
      {job.skills && job.skills.length > 0 && (
        <div className="mb-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-2">Required Skills:</h3>
          <div className="flex flex-wrap gap-2">
            {job.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-gradient-to-r from-blue-50 to-indigo-50 text-indigo-700 text-xs px-3 py-1 rounded-full border border-indigo-200 hover:from-blue-100 hover:to-indigo-100 transition shadow-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="flex justify-between items-center border-t pt-4">
        <Link
          href={`/jobs/${job._id}`}
          className="inline-flex items-center px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold rounded-lg shadow-md hover:from-blue-700 hover:to-indigo-700 transition-colors duration-200"
        >
          View Details
        </Link>
        <div className="text-xs font-medium">
          {job.expiresAt && new Date(job.expiresAt) > new Date() ? (
            <span className="text-amber-600">
              ⏳ Expires in {Math.max(1, Math.floor((new Date(job.expiresAt) - new Date()) / (1000 * 60 * 60 * 24)))} days
            </span>
          ) : job.expiresAt && new Date(job.expiresAt) <= new Date() ? (
            <span className="text-red-600">
              ⚠️ Expired
            </span>
          ) : (
            <span className="text-amber-600">
              ⏳ Expires in {30 - Math.min(29, Math.floor((new Date() - new Date(job.createdAt)) / (1000 * 60 * 60 * 24)))} days
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
