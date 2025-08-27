'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Briefcase, Menu, X } from 'lucide-react';

export default function Header() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showSignupPrompt, setShowSignupPrompt] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { href: '/?type=Full-time#latest-jobs', label: 'Full-time' },
    { href: '/?type=Internship#latest-jobs', label: 'Internship' },
    { href: '/?type=Walk-in#latest-jobs', label: 'Walk-in' },
    { href: '/?type=Referral#latest-jobs', label: 'Referrals' },
    { href: '/admin', label: 'Admin', isProtected: true } // protected link
  ];

 const handleAllJobsClick = (e) => {
  e.preventDefault();
 }


  const handleProtectedClick = (e, link) => {
    e.preventDefault();
    setShowSignupPrompt(true);
  };

  const handleNavigation = (href, e) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const section = document.getElementById(href.substring(1));
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    } else if (href.includes('?')) {
      e.preventDefault();
      const [path, query] = href.split('?');
      router.push(`${path}?${query}`);
    }
  };

  return (
    <header className="bg-white shadow-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Briefcase className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">JobPortal</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) =>
              link.isProtected ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleProtectedClick(e, link)}
                  className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200 hover:bg-gray-50 rounded-md cursor-pointer"
                >
                  {link.label}
                </a>
              ) : link.href === '#latest-jobs' ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleAllJobsClick}
                  className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200 hover:bg-gray-50 rounded-md cursor-pointer"
                >
                  {link.label}
                </a>
              ) : link.href.includes('?') ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavigation(link.href, e)}
                  className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200 hover:bg-gray-50 rounded-md cursor-pointer"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors duration-200 hover:bg-gray-50 rounded-md"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-blue-600 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
          >
            {isMenuOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gray-50 rounded-lg mt-2">
              {navLinks.map((link) =>
                link.isProtected ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      handleProtectedClick(e, link);
                      toggleMenu();
                    }}
                    className="text-gray-600 hover:text-blue-600 block px-3 py-2 text-base font-medium transition-colors duration-200 hover:bg-white rounded-md cursor-pointer"
                  >
                    {link.label}
                  </a>
                ) : link.href === '#latest-jobs' ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      handleAllJobsClick(e);
                      toggleMenu();
                    }}
                    className="text-gray-600 hover:text-blue-600 block px-3 py-2 text-base font-medium transition-colors duration-200 hover:bg-white rounded-md cursor-pointer"
                  >
                    {link.label}
                  </a>
                ) : link.href.includes('?') ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      handleNavigation(link.href, e);
                      toggleMenu();
                    }}
                    className="text-gray-600 hover:text-blue-600 block px-3 py-2 text-base font-medium transition-colors duration-200 hover:bg-white rounded-md cursor-pointer"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-gray-600 hover:text-blue-600 block px-3 py-2 text-base font-medium transition-colors duration-200 hover:bg-white rounded-md"
                    onClick={toggleMenu}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </div>
        )}
      </div>

      {/* Signup Prompt Modal */}
      {showSignupPrompt && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full">
            <h2 className="text-lg font-semibold mb-4">Sign Up Required</h2>
            <p className="text-gray-600 mb-6">
              You must sign up to access the admin panel.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowSignupPrompt(false)}
                className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
              >
                Cancel
              </button>
              <Link
                href="/login"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Go to Signup
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
