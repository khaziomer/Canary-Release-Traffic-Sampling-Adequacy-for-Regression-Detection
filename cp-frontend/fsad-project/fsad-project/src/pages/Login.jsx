import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiUser, FiLock } from "react-icons/fi";
import "../styles/login.css";
import hiBg from "../assets/hi.png"; // adjust path if needed

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

 const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:8082/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    });

    if (!response.ok) {
      const message = await response.text();
      alert(message);
      return;
    }

    const user = await response.json();

    sessionStorage.setItem("isLoggedIn", "true");
    sessionStorage.setItem("userId", user.id);
    sessionStorage.setItem("userName", user.name);
    sessionStorage.setItem("userEmail", user.email);

    navigate("/home");

  } catch (error) {
    console.error("Login error:", error);
    alert("Something went wrong. Please try again.");
  }
};

  return (
    <div
      className="login-page"
      style={{ backgroundImage: `url(${hiBg})` }}
    >
      <div className="login-container">
        <div className="login-box">
          <h2>LOGIN</h2>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <FiUser className="icon" />
              <input
                type="text"
                placeholder="EMAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <FiLock className="icon" />
              <input
                type="password"
                placeholder="PASSWORD"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="brutalist-button">ENTER</button>
          </form>
          <div className="register-link">
            Not a user? <span onClick={() => navigate("/register")}>Register here</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
