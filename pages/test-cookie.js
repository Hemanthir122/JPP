import { useEffect } from 'react';

const TestCookie = () => {
  useEffect(() => {
    // Helper function to get token from cookies
    const getTokenFromCookie = () => {
      const cookieValue = document.cookie
        .split('; ')
        .find(row => row.startsWith('token='))
        ?.split('=')[1];
      return cookieValue || null;
    };

    const token = getTokenFromCookie();
    console.log('Token from cookie:', token);

    if (token) {
      fetch('/api/jobs?limit=200', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
      })
      .then(response => {
        console.log('Jobs API response status:', response.status);
        return response.json();
      })
      .then(data => {
        console.log('Jobs API response:', data);
      })
      .catch(error => {
        console.error('Error fetching jobs:', error);
      });
    } else {
      console.log('No token found in cookie');
    }
  }, []);

  return <div>Check the console for cookie test results.</div>;
};

export default TestCookie;
