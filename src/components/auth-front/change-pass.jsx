import React, { useState } from "react"
import "../assets/css/auth.css"

const ChangePassword = () => {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const email = localStorage.getItem("resetEmail") // use same email

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    try {
      const res = await fetch("http://localhost:3001/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, newPassword: password })
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message || "Failed to change password")
        return
      }

      localStorage.removeItem("resetEmail")
      window.location.href = "/"

    } catch (err) {
      setError("Network error — try again")
    }
  }

  return (
    <>
      <div className="top">
        <div className="head-text">Change Password</div>
        <div className="underline"></div>
      </div>

      <div className="container">
        <form onSubmit={handleSubmit}>

          <div className="inputs">

            <div className="first">
              <label>New Password</label>
              <div className="input">
                <input
                  type="password"
                  placeholder="New Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="first">
              <label>Confirm Password</label>
              <div className="input">
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            </div>

          </div>

          {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

          <div className="submit-container">
            <button className="submit">Change Password</button>
          </div>

        </form>
      </div>
    </>
  )
}

export default ChangePassword

