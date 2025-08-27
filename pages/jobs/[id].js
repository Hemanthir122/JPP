import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { 
  MapPin, 
  DollarSign, 
  Calendar, 
  Building, 
  ExternalLink, 
  ArrowLeft,
  Clock,
  Share2
} from 'lucide-react';
import { formatDistanceToNow, format } from 'date-fns';

export default function JobDetail({ job }) {
  const router = useRouter();
  const [showShareMenu, setShowShareMenu] = useState(false);

  if (router.isFallback) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded mb-4"></div>
            <div className="h-4 bg-gray-300 rounded mb-2"></div>
            <div className="h-4 bg-gray-300 rounded mb-8 w-3/4"></div>
            <div className="h-64 bg-gray-300 rounded"></div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Job Not Found</h1>
          <p className="text-gray-600 mb-8">The job you're looking for doesn't exist or may have expired.</p>
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Job Listings
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const getTypeColor = (type) => {
    const colors = {
      'Full-time': 'bg-blue-100 text-blue-800 border-blue-200',
      'Internship': 'bg-green-100 text-green-800 border-green-200',
      'Walk-in': 'bg-purple-100 text-purple-800 border-purple-200',
      'Referral': 'bg-orange-100 text-orange-800 border-orange-200'
    };
    return colors[type] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const shareJob = (platform) => {
    const url = window.location.href;
    const title = `${job.title} at ${job.company}`;
    
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
    };
    
    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
    
    setShowShareMenu(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowShareMenu(false);
    // You could add a toast notification here
  };

  return (
    <>
      <Head>
        <title>{`${job.title}${job.company ? " at " + job.company : ""} | JobPortal`}</title>

        <meta name="description" content={job.description.substring(0, 160) + (job.description.length > 160 ? '...' : '')} />
        <meta name="keywords" content={`${job.title}, ${job.company}, ${job.location}, ${job.type.toLowerCase()} job`} />
        
        {/* Open Graph */}
        <meta property="og:title" content={`${job.title} at ${job.company}`} />
        <meta property="og:description" content={job.description.substring(0, 160)} />
        <meta property="og:type" content="article" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${job.title} at ${job.company}`} />
        <meta name="twitter:description" content={job.description.substring(0, 160)} />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Header />

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Button */}
          <div className="mb-6">
            <Link 
              href="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 transition-colors duration-200"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Job Listings
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-8 text-white">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex-1 mb-4 md:mb-0">
                  <h1 className="text-3xl md:text-4xl font-bold mb-3">{job.title}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-blue-100">
                    <div className="flex items-center">
                      <Building className="h-5 w-5 mr-2" />
                      <span className="font-medium">{job.company}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-5 w-5 mr-2" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 mr-2" />
                      {job.expiresAt && new Date(job.expiresAt) > new Date() ? (
                        <span>
                          Expires in {Math.max(1, Math.floor((new Date(job.expiresAt) - new Date()) / (1000 * 60 * 60 * 24)))} days
                        </span>
                      ) : job.expiresAt && new Date(job.expiresAt) <= new Date() ? (
                        <span className="font-bold">
                          Expired
                        </span>
                      ) : (
                        <span>
                          Expires in {30 - Math.min(29, Math.floor((new Date() - new Date(job.createdAt)) / (1000 * 60 * 60 * 24)))} days
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative">
                    <button
                      onClick={() => setShowShareMenu(!showShareMenu)}
                      className="inline-flex items-center px-4 py-2 bg-white/20 text-white rounded-md hover:bg-white/30 transition-colors duration-200"
                    >
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </button>
                    
                    {showShareMenu && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
                        
                        
                        <button
                          onClick={copyToClipboard}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                        >
                          Copy Link
                        </button>
                      </div>
                    )}
                  </div>
                  
                 
                </div>
              </div>
            </div>

            {/* Job Details */}
            <div className="p-6">
              {/* Job Meta Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center text-gray-600 mb-1">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span className="text-sm">Job Type</span>
                  </div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getTypeColor(job.type)}`}>
                    {job.type}
                  </span>
                </div>

                {job.salary && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center text-gray-600 mb-1">
                      <DollarSign className="h-4 w-4 mr-2" />
                      <span className="text-sm">Salary</span>
                    </div>
                    <p className="font-semibold text-gray-900">{job.salary}</p>
                  </div>
                )}

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center text-gray-600 mb-1">
                    <Clock className="h-4 w-4 mr-2" />
                    <span className="text-sm">Posted</span>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {formatDistanceToNow(new Date(job.createdAt))} ago
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center text-gray-600 mb-1">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span className="text-sm">Expires</span>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {job.expiresAt 
                      ? Math.max(0, Math.floor((new Date(job.expiresAt) - new Date()) / (1000 * 60 * 60 * 24))) 
                      : 30 - Math.floor((new Date() - new Date(job.createdAt)) / (1000 * 60 * 60 * 24))} days
                  </p>
                </div>

                {job.experience && (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center text-gray-600 mb-1">
                      <Clock className="h-4 w-4 mr-2" />
                      <span className="text-sm">Experience</span>
                    </div>
                    <p className="font-semibold text-gray-900">{job.experience}</p>
                  </div>
                )}
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
                <div className="flex items-center text-gray-600 mb-2">
                  <span className="text-sm font-medium">Required Skills</span>
                </div>
                {job.skills && job.skills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-md border border-blue-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No skills mentioned</p>
                )}
              </div>
              {/* Job Description */}
              <div className="prose prose-lg max-w-none">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Description</h2>
                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {job.description}
                </div>
              </div>

              {/* Apply Section */}
              <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Ready to Apply?</h3>
                <p className="text-gray-600 mb-4">
                  Don't miss out on this opportunity. Apply now and take the next step in your career.
                </p>
                <a
                  href={job.applyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors duration-200"
                >
                  Apply for this Position
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </div>
            </div>
          </div>

          {/* Ad Section */}
         
        </main>

        <Footer />
      </div>
    </>
  );
}

export async function getServerSideProps({ params }) {
  try {
    const baseUrl = process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : process.env.NODE_ENV === 'production' 
        ? 'https://your-domain.com' // Replace with your actual domain
        : 'http://localhost:3000';

    const response = await fetch(`${baseUrl}/api/jobs/${params.id}`);
    
    if (!response.ok) {
      return {
        notFound: true
      };
    }
    
    const data = await response.json();
    
    if (!data.success) {
      return {
        notFound: true
      };
    }
    
    return {
      props: {
        job: JSON.parse(JSON.stringify(data.data))
      }
    };
  } catch (error) {
    console.error('Error fetching job:', error);
    return {
      notFound: true
    };
  }
}