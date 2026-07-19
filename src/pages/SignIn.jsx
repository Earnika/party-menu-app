import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/signin.css";

import { loginUser } from "../services/authService";
import { AuthContext } from "../context/AuthContext";

function SignIn() {
  const navigate = useNavigate();

  const { login, isAuthenticated } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await loginUser(email, password);

      if (response.success) {
        login(response.data.user, response.data.token);
        navigate("/");
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError("Something went wrong.");
    }

    setLoading(false);
  };

  return (
    <div className="signin-container">
      <div className="signin-box">
        <h1>🍽️ Party Menu</h1>

        <p>Sign in to explore our delicious menu</p>

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignIn;