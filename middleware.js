import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { verifyToken } from './lib/auth';

export function middleware(req) {
  console.log("Middleware executed");
  console.log("Request cookies:", req.cookies);

  // Get token from cookies
  const token = req.cookies.get('token')?.value;
  console.log("Token retrieved from cookies:", token);

  if (!token) {
    console.log("No token found, redirecting to login");
    return NextResponse.redirect(new URL('/login', req.url));
  }

  try {
    // Create a mock request object with the token in cookies and headers
    const mockReq = {
      cookies: { token: token },
      headers: { authorization: `Bearer ${token}` }
    };
    
    // Use our centralized verifyToken function
    const decoded = verifyToken(mockReq);
    
    if (!decoded) {
      console.log("Token verification failed");
      return NextResponse.redirect(new URL('/login', req.url));
    }
    
    console.log("✅ Token verified, proceeding");
    console.log("Decoded token:", decoded);

    return NextResponse.next();
  } catch (err) {
    console.error("JWT verification failed:", err.message);

    if (err.name === 'TokenExpiredError') {
      console.log("Token expired, redirecting to login");
    } else if (err.name === 'JsonWebTokenError') {
      console.log("Invalid token, redirecting to login");
    }

    // Clear the invalid token cookie
    const response = NextResponse.redirect(new URL('/login', req.url));
    response.cookies.delete('token');
    return response;
  }
}

// Apply middleware to admin routes
export const config = {
  matcher: ["/admin", "/admin/:path*"],
  runtime: "nodejs",
};
