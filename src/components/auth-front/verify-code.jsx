import React, { useState, useEffect } from "react";
import "../assets/css/auth.css";

const VerifyCode = () => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [canResend, setCanResend] = useState(false);

  const email = localStorage.getItem("resetEmail");

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) {
      setCanResend(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:3001/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code: otp }) // send code, not otp
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid code");
        return;
      }

      window.location.href = "/change-password";
    } catch (err) {
      setError("Network error — try again");
    }
  };

  const handleResend = async () => {
    try {
      const res = await fetch("http://localhost:3001/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      alert(data.message);
      setTimeLeft(300);
      setCanResend(false);
    } catch (err) {
      setError("Failed to resend OTP");
    }
  };

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, "0");
    const s = (sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <>
      <div className="top" style={{ marginTop: "70px" }}>
        <div className="head-text">Verify Code</div>
        <div className="underline"></div>
      </div>
      <div className="container">
        <p>Enter the OTP sent to: <b>{email}</b></p>

        <form onSubmit={handleSubmit}>
          <div className="input">
            <input type="text" pattern="\d{6}" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} required/>
          </div>
          <p>Your Code Expires in : <span style={{color:"red"}}>{formatTime(timeLeft)}</span></p>

          {error && <p style={{ color: "red" }}>{error}</p>}

          {/* <button type="submit" disabled={canResend}>Verify</button> */}
          {!canResend && (
            <div className="submit-container">
              <button type="submit" className="submit">Verify</button>
            </div>
          )}
        </form>

        {canResend && (
          <button className="submit" onClick={handleResend}>
            Resend Code
          </button>
        )}
      </div>
    </>
  );
};

export default VerifyCode;