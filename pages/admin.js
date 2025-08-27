'use client';

import { useState, useEffect } from 'react';
import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JobForm from '@/components/JobForm';
import { Edit, Trash2, Eye, Plus } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useRouter } from 'next/navigation';

export default function AdminPanel() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [cleaningExpired, setCleaningExpired] = useState(false);
  const [cleanupMessage, setCleanupMessage] = useState('');

  const router = useRouter();

  // Fetch jobs
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/jobs?limit=200', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include', // important to send httpOnly cookie
      });

      if (response.status === 401) {
        router.push('/login'); // token invalid or missing
        return;
      }

      if (!response.ok) {
        console.error('Failed to fetch jobs', response.status);
        return;
      }

      const data = await response.json();
      if (data.success) setJobs(data.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      alert('Error fetching jobs. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleJobSuccess = (job) => {
    if (editingJob) {
      setJobs(jobs.map(j => j._id === job._id ? job : j));
      setEditingJob(null);
    } else {
      setJobs([job, ...jobs]);
    }
    setShowForm(false);
    alert('Job saved successfully!');
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setShowForm(true);
  };

  const handleDelete = async (jobId) => {
    setDeleteConfirm(null);
    try {
      const response = await fetch(`/api/jobs/${jobId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include', // important to send httpOnly cookie
      });

      if (response.status === 401) {
        router.push('/login');
        return;
      }

      if (response.ok) {
        setJobs(jobs.filter(job => job._id !== jobId));
        alert('Job deleted successfully!');
      } else {
        throw new Error('Failed to delete job');
      }
    } catch (error) {
      console.error('Error deleting job:', error);
      alert('Error deleting job. Please try again.');
    }
  };
  
  const cleanupExpiredJobs = async () => {
    setCleaningExpired(true);
    setCleanupMessage('');
    try {
      const response = await fetch('/api/jobs/expire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
      });

      if (response.status === 401) {
        router.push('/login');
        return;
      }

      const data = await response.json();
      if (response.ok) {
        setCleanupMessage(`${data.message}`);
        // Refresh job list to reflect changes
        fetchJobs();
      } else {
        throw new Error(data.error || 'Failed to clean up expired jobs');
      }
    } catch (error) {
      console.error('Error cleaning up expired jobs:', error);
      setCleanupMessage(`Error: ${error.message}`);
    } finally {
      setCleaningExpired(false);
    }
  };

  const getTypeColor = (type) => {
    const colors = {
      'Full-time': 'bg-blue-100 text-blue-800',
      'Internship': 'bg-green-100 text-green-800',
      'Walk-in': 'bg-purple-100 text-purple-800',
      'Referral': 'bg-orange-100 text-orange-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <>
      <Head>
        <title>Admin Panel - JobPortal</title>
        <meta name="description" content="Admin panel for managing job postings" />
        <meta name="robots" content="noindex,nofollow" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Header />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Panel</h1>
              <p className="text-gray-600">Manage job postings and applications</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-4 sm:mt-0">
              <button
                onClick={cleanupExpiredJobs}
                disabled={cleaningExpired}
                className="inline-flex items-center justify-center px-4 py-2 bg-amber-600 text-white font-medium rounded-md hover:bg-amber-700 transition-colors duration-200 disabled:bg-amber-400"
              >
                {cleaningExpired ? 'Cleaning...' : 'Clean Expired Jobs'}
              </button>
              <button
                onClick={() => { setShowForm(!showForm); setEditingJob(null); }}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                <Plus className="h-4 w-4 mr-2" />
                {showForm ? 'Cancel' : 'Add New Job'}
              </button>
            </div>
          </div>
          
          {cleanupMessage && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
              <p className="text-green-800">{cleanupMessage}</p>
            </div>
          )}

          {showForm && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {editingJob ? 'Edit Job' : 'Add New Job'}
              </h2>
              <JobForm initialData={editingJob} onSuccess={handleJobSuccess} />

            </div>
          )}

          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">
                All Jobs ({jobs.length})
              </h2>
            </div>

            {loading ? (
              <div className="p-6">
                <div className="animate-pulse space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-16 bg-gray-200 rounded"></div>
                  ))}
                </div>
              </div>
            ) : jobs.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                No jobs found. Create your first job posting!
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job Details</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company & Location</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Posted</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Expires</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {jobs.map((job) => (
                      <tr key={job._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{job.title}</div>
                            {job.salary && <div className="text-sm text-gray-500">{job.salary}</div>}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{job.company}</div>
                          <div className="text-sm text-gray-500">{job.location}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(job.type)}`}>
                            {job.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {job.createdAt ? (
                            !isNaN(Date.parse(job.createdAt))
                              ? formatDistanceToNow(new Date(job.createdAt), { addSuffix: true })
                              : "Unknown"
                          ) : "Not Available"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {job.expiresAt ? (
                            !isNaN(Date.parse(job.expiresAt))
                              ? (
                                <span className={new Date(job.expiresAt) < new Date() ? 'text-red-500 font-medium' : ''}>
                                  {formatDistanceToNow(new Date(job.expiresAt), { addSuffix: true })}
                                </span>
                              )
                              : "Unknown"
                          ) : "30 days from posting"}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <a href={`/jobs/${job._id}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-900 p-1 hover:bg-blue-50 rounded">
                              <Eye className="h-4 w-4" />
                            </a>
                            <button onClick={() => handleEdit(job)} className="text-green-600 hover:text-green-900 p-1 hover:bg-green-50 rounded">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button onClick={() => setDeleteConfirm(job._id)} className="text-red-600 hover:text-red-900 p-1 hover:bg-red-50 rounded">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>

        {deleteConfirm && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <div className="mt-3 text-center">
                <h3 className="text-lg font-medium text-gray-900">Delete Job</h3>
                <div className="mt-2 px-7 py-3">
                  <p className="text-sm text-gray-500">
                    Are you sure you want to delete this job? This action cannot be undone.
                  </p>
                </div>
                <div className="flex justify-center space-x-3 px-4 py-3">
                  <button
                    onClick={() => setDeleteConfirm(null)}
                    className="px-4 py-2 bg-gray-300 text-gray-800 text-base font-medium rounded-md hover:bg-gray-400 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleDelete(deleteConfirm)}
                    className="px-4 py-2 bg-red-600 text-white text-base font-medium rounded-md hover:bg-red-700 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <Footer />
      </div>
    </>
  );
}
