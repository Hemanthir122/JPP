import jwt from "jsonwebtoken";

/**
 * Verifies a JWT token from the Authorization header
 * @param {Object} req - The request object
 * @returns {Object|null} - The decoded token or null if invalid
 */
export const verifyToken = (req) => {
  try {
    // First try to get token from Authorization header
    let token = req.headers.authorization?.split(" ")[1];
    
    // If no token in header, try to get from cookies
    if (!token && req.cookies) {
      token = req.cookies.token;
    }
    
    if (!token) {
      console.log("No token found in request");
      return null;
    }

    if (!process.env.JWT_SECRET) {
      console.error("JWT_SECRET is not defined in environment variables");
      return null;
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;
  } catch (error) {
    console.error("JWT verification error:", error.message);
    return null;
  }
};

/**
 * Creates a JWT token for a user
 * @param {Object} payload - The data to encode in the token
 * @returns {string} - The JWT token
 */
export const createToken = (payload) => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined in environment variables");
    }
    
    return jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
  } catch (error) {
    console.error("Error creating JWT token:", error.message);
    throw error;
  }
};
