// Simple test to check cookie handling
console.log('Testing cookie functionality...');

// Function to get cookie value
function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
}

// Check if token cookie exists
const token = getCookie('token');
console.log('Token from cookie:', token);

if (token) {
  console.log('Token found in cookie!');
  // Try to access admin page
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
