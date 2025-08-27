import { useState } from "react";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // ✅ Hardcoded credentials
    const ADMIN_EMAIL = "hemanth122@gmail.com";
    const ADMIN_PASSWORD = "hemanth112233445566";

    try {
      // ✅ Check entered values
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        alert("Signup successful!");
        window.location.href = "/login"; // ✅ Redirect to login
      } else {
        setError("Invalid credentials! Use correct email & password.");
      }
    } catch (err) {
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #6e8efb, #a777e3)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "3rem",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "2rem", color: "#333" }}>
          Signup
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
        >
          {/* Full Name Field */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={{ marginBottom: "0.5rem", fontWeight: "bold" }}>
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Enter your full name"
              style={{
                padding: "0.8rem",
                borderRadius: "8px",
                border: "1px solid #ccc",
                outline: "none",
                transition: "0.3s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#6e8efb")}
              onBlur={(e) => (e.target.style.borderColor = "#ccc")}
            />
          </div>

          {/* Email Field */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={{ marginBottom: "0.5rem", fontWeight: "bold" }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="Enter your email"
              style={{
                padding: "0.8rem",
                borderRadius: "8px",
                border: "1px solid #ccc",
                outline: "none",
                transition: "0.3s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#6e8efb")}
              onBlur={(e) => (e.target.style.borderColor = "#ccc")}
            />
          </div>

          {/* Password Field */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={{ marginBottom: "0.5rem", fontWeight: "bold" }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
              style={{
                padding: "0.8rem",
                borderRadius: "8px",
                border: "1px solid #ccc",
                outline: "none",
                transition: "0.3s",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#6e8efb")}
              onBlur={(e) => (e.target.style.borderColor = "#ccc")}
            />
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "0.8rem",
              borderRadius: "8px",
              border: "none",
              background: "#6e8efb",
              color: "white",
              fontWeight: "bold",
              cursor: loading ? "not-allowed" : "pointer",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              !loading && (e.target.style.background = "#5a6ddb")
            }
            onMouseOut={(e) =>
              !loading && (e.target.style.background = "#6e8efb")
            }
          >
            {loading ? "Signing up..." : "Signup"}
          </button>
        </form>

        {/* Error Message */}
        {error && (
          <p style={{ color: "red", marginTop: "1rem", textAlign: "center" }}>
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
