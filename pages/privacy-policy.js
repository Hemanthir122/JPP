import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>Privacy Policy - JobPortal</title>
        <meta name="description" content="JobPortal's Privacy Policy - Learn how we handle your information." />
        <meta name="robots" content="index,follow" />
      </Head>

      <div className="min-h-screen bg-gray-50">
        <Header />

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
            <p className="text-gray-600 mb-8">Last updated: August 26, 2025</p>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Introduction</h2>
                <p className="text-gray-700 mb-4">
                  JobPortal ("we," "our," or "us") respects your privacy. This site does <strong>not collect any personal data</strong> from users. You can freely browse job listings and use our services without creating an account or providing personal information.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Cookies and Analytics</h2>
                <p className="text-gray-700 mb-4">
                  While we do not collect personal information, we may use cookies or third-party services (like Google Analytics) to monitor website performance and traffic trends. This helps us improve the site and deliver better user experience.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Data Retention</h2>
                <p className="text-gray-700 mb-4">
                  Since we do not collect personal data, there is no user information stored. Job postings on the site are automatically deleted after 30 days to keep listings up to date.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
                <p className="text-gray-700 mb-4">
                  If you have any questions regarding this Privacy Policy, please contact us:
                </p>
                <ul className="list-none text-gray-700">
                  <li><strong>Email:</strong> privacy@jobportal.com</li>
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
