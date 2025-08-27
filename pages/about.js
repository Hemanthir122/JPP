import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Users, Target, Award, Heart } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: Users,
      title: "People First",
      description: "Millions of people in India are searching for jobs every day. We faced the same challenge and built a platform that truly prioritizes job seekers."
    },
    {
      icon: Target,
      title: "Simple & Accessible",
      description: "JobPortal is free and easy to use, without requiring login or signup. Users can directly explore job opportunities quickly and efficiently."
    },
    {
      icon: Award,
      title: "Fresh & Relevant",
      description: "All job postings are automatically removed after 30 days to ensure that job seekers always see current and active opportunities."
    },
    {
      icon: Heart,
      title: "Trusted & Valuable",
      description: "JobPortal provides a safe, reliable, and professional job search experience. We focus on user satisfaction and high-quality listings, making it an ideal platform for job seekers and advertisers alike."
    }
  ];

  return (
    <>
      <Head>
        <title>About Us - JobPortal</title>
        <meta name="description" content="JobPortal is a simple, reliable platform that helps millions in India find jobs directly, without login or signup. Discover our story, values, and mission." />
        <meta name="keywords" content="JobPortal, job search India, simple job platform, no login job site, find jobs fast, trusted job listings" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Header />

        <main>
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">About JobPortal</h1>
              <p className="text-xl md:text-2xl text-blue-100 leading-relaxed">
                Millions of people in India search for jobs every day. We faced the same challenge, so we built JobPortal — a simple and reliable platform that helps people find jobs directly, without login or signup. Our focus is on accessibility, efficiency, and user satisfaction. All job postings remain active for 30 days to ensure fresh and relevant opportunities.
              </p>
            </div>
          </section>

          {/* Mission Section */}
          <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    Our mission is to make job search simple, accessible, and effective for everyone in India. We understand the struggles of job seekers, and we designed JobPortal to remove unnecessary barriers like login or signup so users can focus on finding the right job quickly.
                  </p>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                    All jobs remain posted for 30 days to keep listings fresh and relevant. JobPortal ensures a high-quality experience for both job seekers and employers while being a professional and trustworthy platform for advertisers and partners.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-8 rounded-xl">
                  <img
                    src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Team collaboration"
                    className="w-full h-64 object-cover rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Values Section */}
          <section className="py-16 bg-gray-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  These core values guide everything we do and make JobPortal a professional and reliable platform for job seekers and advertisers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {values.map((value, index) => (
                  <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                    <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
                      <value.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </main>

        <Footer />
      </div>
    </>
  );
}
