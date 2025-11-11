import { useState } from "react";
import "./Logincss.css";   // ✅ IMPORT CSS

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      console.log("Login:", { email, password });
      alert("Logged in!");
    } else {
      console.log("Signup:", { name, email, phone, aadhaar, password });
      alert("Account created!");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{isLogin ? "Login" : "Sign Up"}</h2>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <input type="text" placeholder="Full Name"
                value={name} onChange={(e) => setName(e.target.value)} required />

              <input type="tel" placeholder="Phone Number"
                value={phone} onChange={(e) => setPhone(e.target.value)}
                pattern="[0-9]{10}" title="Enter 10 digit phone number" required />

              <input type="text" placeholder="Aadhaar Number"
                value={aadhaar} onChange={(e) => setAadhaar(e.target.value)}
                pattern="[0-9]{12}" title="Enter 12 digit Aadhaar number" required />
            </>
          )}

          <input type="email" placeholder="Email"
            value={email} onChange={(e) => setEmail(e.target.value)} required />

          <input type="password" placeholder="Password"
            value={password} onChange={(e) => setPassword(e.target.value)} required />

          <button type="submit" className="btn-auth">
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p>
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span className="toggle-text"
            onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Sign Up" : " Login"}
          </span>
        </p>
      </div>
    </div>
  );
}
