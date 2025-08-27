import Link from 'next/link';
import { Briefcase, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { href: '/about', label: 'About Us' },
      { href: '/contact', label: 'Contact' },
      { href: '/privacy-policy', label: 'Privacy Policy' },
      { href: '/terms-and-conditions', label: 'Terms & Conditions' }
    ],
    jobTypes: [
      { href: '/?type=Full-time', label: 'Full-time Jobs' },
      { href: '/?type=Internship', label: 'Internships' },
      { href: '/?type=Walk-in', label: 'Walk-in Jobs' },
      { href: '/?type=Referral', label: 'Referrals' }
    ]
  };

  const socialLinks = [
    { href: 'https://facebook.com', icon: Facebook, label: 'Facebook' },
    { href: 'https://twitter.com', icon: Twitter, label: 'Twitter' },
    { href: 'https://linkedin.com', icon: Linkedin, label: 'LinkedIn' },
    { href: 'https://instagram.com', icon: Instagram, label: 'Instagram' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8">
          {/* Company Info */}
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <Briefcase className="h-6 w-6 text-blue-400" />
              <span className="text-xl font-bold">JobPortal</span>
            </div>
            <p className="text-gray-300 text-sm mb-2 max-w-xs">
              Your destination for job opportunities. Connecting professionals with companies.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-blue-600 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="flex-1">
            <h3 className="text-sm font-semibold mb-2">Company</h3>
            <ul className="space-y-1 text-sm">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-blue-600 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Job Categories */}
          <div className="flex-1">
            <h3 className="text-sm font-semibold mb-2">Job Categories</h3>
            <ul className="space-y-1 text-sm">
              {footerLinks.jobTypes.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-blue-600 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-6 pt-4 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-300">
          <p>© {currentYear} JobPortal. All rights reserved.</p>
          <p className="mt-1 sm:mt-0">Built with ❤️ for job seekers everywhere</p>
        </div>
      </div>
    </footer>
  );
}
