// 1. FIXED API Route: pages/api/auth/login.js
import { serialize } from "cookie";
import { createToken } from "../../../lib/auth";

export default async function handler(req, res) {
  console.log(`🔍 Login API called - Method: ${req.method}, URL: ${req.url}`);
  
  // Only allow POST requests
  if (req.method !== "POST") {
    console.log(`❌ Method not allowed: ${req.method}`);
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email, password } = req.body;
  console.log(`📧 Login attempt for email: ${email}`);

  // Validate input
  if (!email || !password) {
    console.log("❌ Missing email or password");
    return res.status(400).json({ error: "Email and password are required" });
  }

  // Check credentials
  if (
    email !== process.env.ADMIN_EMAIL ||
    password !== process.env.ADMIN_PASSWORD
  ) {
    console.log("❌ Invalid credentials provided");
    return res.status(401).json({ error: "Invalid credentials" });
  }

  try {
    // Create JWT token
    const token = createToken({ 
      email, 
      role: "admin",
      sub: email, // Add subject for better compatibility
      iat: Math.floor(Date.now() / 1000) // Issued at time
    });

    console.log("✅ JWT token created successfully");

    // Set cookie
    const cookie = serialize("token", token, {
      httpOnly: true, // Set to true for better security
      secure: process.env.NODE_ENV === 'production', // Auto-detect environment
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
      path: "/",
    });

    res.setHeader("Set-Cookie", cookie);
    console.log("✅ Cookie set successfully:", cookie);
    console.log("Response sent with token and user data:", { 
      success: true, 
      token,
      user: { email, role: "admin" }
    });
    console.log("Response sent with token and user data:", { 
      success: true, 
      token,
      user: { email, role: "admin" }
    });

    return res.status(200).json({ 
      success: true, 
      token,
      user: { email, role: "admin" }
    });

  } catch (error) {
    console.error("❌ JWT signing error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}