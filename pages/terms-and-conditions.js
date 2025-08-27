import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function TermsAndConditions() {
  return (
    <>
      <Head>
        <title>Terms and Conditions - JobPortal</title>
        <meta name="description" content="JobPortal's Terms and Conditions - User agreement and website rules." />
        <meta name="robots" content="index,follow" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Header />

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Terms and Conditions</h1>
            <p className="text-gray-600 mb-8">Last updated: August 26, 2025</p>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Agreement to Terms</h2>
                <p className="text-gray-700 mb-4">
                  By accessing and using JobPortal, you agree to follow these Terms and Conditions. If you do not agree, you must not use the website.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Description of Service</h2>
                <p className="text-gray-700 mb-4">
                  JobPortal provides a free platform where users can browse job listings and career resources without creating an account or sharing personal information.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Job Postings</h2>
                <ul className="list-disc pl-6 text-gray-700 mb-4">
                  <li>All job postings must be legitimate employment opportunities.</li>
                  <li>Postings are automatically removed after 30 days.</li>
                  <li>We reserve the right to remove any posting that violates rules or is inappropriate.</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Content Use</h2>
                <p className="text-gray-700 mb-4">
                  All content on JobPortal is for informational purposes. Users may not redistribute or copy content without permission.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Disclaimers</h2>
                <p className="text-gray-700 mb-4">
                  The Service is provided "as is." We do not guarantee job availability or accuracy of postings. Users access the site at their own risk.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
                <p className="text-gray-700 mb-4">
                  For questions about these Terms:
                </p>
                <ul className="list-none text-gray-700">
                  <li><strong>Email:</strong> legal@jobportal.com</li>
                  <li><strong>Phone:</strong> +1 (555) 123-4567</li>
                  <li><strong>Address:</strong> 123 Business Ave, Suite 100, New York, NY 10001</li>
                </ul>
              </section>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
