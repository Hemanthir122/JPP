import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchBar from '@/components/SearchBar';
import JobCard from '@/components/JobCard';
import { Briefcase, Users, Clock, Award, ChevronRight } from 'lucide-react';

export default function Home({ initialJobs = [], pagination = {}, query = {} }) {
  const [jobs, setJobs] = useState(initialJobs);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(pagination.current || 1);
  const [totalPages, setTotalPages] = useState(pagination.pages || 1);
  const router = useRouter();

  const jobTypes = [
    { 
      type: 'Full-time', 
      icon: Briefcase, 
      color: 'from-blue-500 to-blue-600',
      count: '1,200+',
      description: 'Permanent positions with benefits'
    },
    { 
      type: 'Internship', 
      icon: Users, 
      color: 'from-green-500 to-green-600',
      count: '450+',
      description: 'Learn and grow with top companies'
    },
    { 
      type: 'Walk-in', 
      icon: Clock, 
      color: 'from-purple-500 to-purple-600',
      count: '200+',
      description: 'Immediate interview opportunities'
    },
    { 
      type: 'Referral', 
      icon: Award, 
      color: 'from-orange-500 to-orange-600',
      count: '150+',
      description: 'Jobs through employee referrals'
    }
  ];

  useEffect(() => {
    if (router.query.type || router.query.search || router.query.location) {
      fetchJobs();
    }
  }, [router.query]);

  const fetchJobs = async (page = 1) => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        ...router.query
      });
      
      const response = await fetch(`/api/jobs?${queryParams}`);
      const data = await response.json();
      
      if (data.success) {
        setJobs(data.data);
        setCurrentPage(data.pagination.current);
        setTotalPages(data.pagination.pages);
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      fetchJobs(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSearch = (searchQuery) => {
    const queryParams = new URLSearchParams(searchQuery);
    router.push(`/?${queryParams.toString()}`);
  };

  const handleTypeClick = (type) => {
    router.push(`/?type=${type}`);
  };

  return (
    <>
      <Head>
        <title>JobPortal - Find Your Dream Job Today</title>
        <meta name="description" content="Discover thousands of job opportunities across Full-time, Internship, Walk-in, and Referral positions. Connect with top employers and advance your career." />
        <meta name="keywords" content="jobs, careers, employment, full-time jobs, internships, walk-in interviews, job referrals" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        
        {/* Open Graph */}
        <meta property="og:title" content="JobPortal - Find Your Dream Job Today" />
        <meta property="og:description" content="Discover thousands of job opportunities across multiple categories" />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="JobPortal - Find Your Dream Job Today" />
        <meta name="twitter:description" content="Discover thousands of job opportunities" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <main>
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  Find Your <span className="text-yellow-300">Dream Job</span> Today
                </h1>
                <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-8 leading-relaxed">
                  Discover thousands of opportunities across Full-time, Internship, Walk-in, and Referral positions
                </p>
              </div>
              
              <div className="max-w-4xl mx-auto">
                <SearchBar onSearch={handleSearch} />
              </div>
            </div>
          </section>

          {/* Job Categories */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  Explore Job Categories
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  Find the perfect opportunity that matches your career goals and aspirations
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {jobTypes.map((category) => (
                  <div
                    key={category.type}
                    onClick={() => handleTypeClick(category.type)}
                    className="group cursor-pointer bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-transparent overflow-hidden"
                  >
                    <div className={`h-2 bg-gradient-to-r ${category.color}`}></div>
                    <div className="p-6">
                      <div className={`w-12 h-12 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <category.icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {category.type}
                      </h3>
                      <p className="text-2xl font-bold text-gray-700 mb-2">{category.count}</p>
                      <p className="text-sm text-gray-500 mb-4">{category.description}</p>
                      <div className="flex items-center text-blue-600 group-hover:text-blue-700 transition-colors">
                        <span className="text-sm font-medium">View Jobs</span>
                        <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Job Listings */}
          <section id="latest-jobs"  className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    {query.type ? `${query.type} Jobs` : 'Latest Jobs'}
                    {query.search && ` for "${query.search}"`}
                  </h2>
                  <p className="text-gray-600">
                    {jobs.length > 0 
                      ? `Showing ${jobs.length} of ${pagination.total || 0} jobs`
                      : 'No jobs found'
                    }
                  </p>
                </div>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
                      <div className="h-4 bg-gray-300 rounded mb-4"></div>
                      <div className="h-4 bg-gray-300 rounded mb-2 w-3/4"></div>
                      <div className="h-4 bg-gray-300 rounded mb-4 w-1/2"></div>
                      <div className="h-20 bg-gray-300 rounded mb-4"></div>
                      <div className="h-8 bg-gray-300 rounded w-1/3"></div>
                    </div>
                  ))}
                </div>
              ) : jobs.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                    {jobs.map((job) => (
                      <JobCard key={job._id} job={job} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex justify-center items-center space-x-2">
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Previous
                      </button>
                      
                      {[...Array(totalPages)].map((_, i) => {
                        const page = i + 1;
                        if (
                          page === 1 ||
                          page === totalPages ||
                          (page >= currentPage - 2 && page <= currentPage + 2)
                        ) {
                          return (
                            <button
                              key={page}
                              onClick={() => handlePageChange(page)}
                              className={`px-4 py-2 text-sm font-medium rounded-md ${
                                page === currentPage
                                  ? 'bg-blue-600 text-white'
                                  : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                              }`}
                            >
                              {page}
                            </button>
                          );
                        }
                        return null;
                      })}
                      
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12">
                  <Briefcase className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-gray-900 mb-2">No jobs found</h3>
                  <p className="text-gray-500 mb-6">
                    Try adjusting your search criteria or check back later for new opportunities.
                  </p>
                  <button
                    onClick={() => router.push('/')}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    View All Jobs
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Ad Section */}
          {/* <section className="py-8 bg-white border-t border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-lg p-8 text-center">
                <p className="text-sm text-gray-500 mb-2">Advertisement</p>
                <div className="h-32 bg-gray-300 rounded-lg flex items-center justify-center">
                  <p className="text-gray-500">Your Ad Here - Google AdSense</p>
                </div>
              </div>
            </div>
          </section> */}
        </main>

        <Footer />
      </div>
    </>
  );
}

export async function getServerSideProps({ query }) {
  try {
    // Build query parameters
    const params = new URLSearchParams({
      page: '1',
      limit: '12',
      ...query
    });

    // In development, use localhost. In production, use the actual domain.
    const baseUrl = process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : process.env.NODE_ENV === 'production' 
        ? 'https://your-domain.com' // Replace with your actual domain
        : 'http://localhost:3000';

    const response = await fetch(`${baseUrl}/api/jobs?${params}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch jobs');
    }
    
    const data = await response.json();
    
    return {
      props: {
        initialJobs: data.data || [],
        pagination: data.pagination || {},
        query: query || {}
      }
    };
  } catch (error) {
    console.error('Error in getServerSideProps:', error);
    return {
      props: {
        initialJobs: [],
        pagination: {},
        query: query || {}
      }
    };
  }
}