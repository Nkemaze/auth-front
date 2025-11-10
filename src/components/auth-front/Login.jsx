import { useState } from 'react'
import '../assets/css/auth.css'

import email_icon from '../assets/email.png'
import pass_icon from '../assets/view.svg'
import { Link } from 'react-router-dom';

const Auth = () => {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    console.log('Login submitted', formData)
    setFormData({ email: '', password: '' })
  }

  return (
    <div className='container'>
      <div className="header">
        <div className="text">Login</div>
        <div className="underline"></div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="inputs">
          <div className="input">
            <img src={email_icon} alt="" />
            <input type="email" name="email" placeholder='Email' value={formData.email} onChange={handleChange} required/>
          </div>
          <div className="input">
            <img src={pass_icon} alt="" />
            <input type="password" name="password" placeholder='Password' value={formData.password} onChange={handleChange} required/>
          </div>
        </div>
        {error && <div className="error-message" style={{ color: 'red', textAlign: 'center', margin: '10px 0' }}>{error}</div>}
        <div className="forgot"><span>Forgotten Password</span></div>
        <div className="submit-container">
          <button type="submit" className="submit">Login</button>
          <Link to="/signup"><div className="submit gray">Sign Up</div></Link>
        </div>
      </form>
    </div>
  )
}

export default Auth

