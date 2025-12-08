import React, { useState } from "react"
import "../assets/css/auth.css"

const SendCode = () => {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    try {
      const res = await fetch("http://localhost:3001/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || "Failed to send code")
        return
      }

      // Save email in localStorage so next page can use it
      localStorage.setItem("resetEmail", email)

      setSuccess("Code sent successfully! Check your email.")
      setTimeout(() => window.location.href = "/verify-code", 1000)

    } catch (err) {
      setError("Network error — try again")
    }
  }

  return (
    <>
      <div className="top" style={{ marginTop: "70px" }}>
        <div className="head-text">Forgot Password</div>
        <div className="underline"></div>
      </div>

      <div className="container">
        <form onSubmit={handleSubmit}>
          <div className="inputs">

            <div className="first">
              <label>Email</label>
              <div className="input">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

          </div>

          {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
          {success && <p style={{ color: "green", textAlign: "center" }}>{success}</p>}

          <div className="submit-container">
            <button className="submit">Send Code</button>
          </div>

        </form>
      </div>
    </>
  )
}

export default SendCode
