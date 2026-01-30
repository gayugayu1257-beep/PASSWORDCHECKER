import { useState } from "react";
import "./App.css";

export default function App() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const rules = {
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
    length: password.length >= 8,
  };

  const score = Object.values(rules).filter(Boolean).length;

  const strength =
    score <= 2 ? "Weak" : score <= 4 ? "Medium" : "Strong";

  const isStrong = strength === "Strong"; // 👈 NEW

  return (
    <div className="container">
      <div className="card">
        <h1>🔐 Password Strength Checker</h1>

        <div style={{ position: "relative" }}>
          <input
            type={show ? "text" : "password"}
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <span
            onClick={() => setShow(!show)}
            style={{
              position: "absolute",
              right: "15px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              fontSize: "18px",
            }}
          >
            {show ? "🙈" : "👁"}
          </span>
        </div>

        <div className={`strength ${strength.toLowerCase()}`}>
          Strength: {strength}
        </div>

        {/* ✅ Login success message */}
        {isStrong && (
          <p style={{ color: "green", fontWeight: "bold", textAlign: "center" }}>
            ✅ Login Successful
          </p>
        )}

        <ul className="rules">
          <li className={rules.lowercase ? "ok" : "bad"}>Lowercase letter</li>
          <li className={rules.uppercase ? "ok" : "bad"}>Uppercase letter</li>
          <li className={rules.number ? "ok" : "bad"}>Number</li>
          <li className={rules.symbol ? "ok" : "bad"}>Symbol</li>
          <li className={rules.length ? "ok" : "bad"}>Min 8 characters</li>
        </ul>
      </div>
    </div>
  );
}
