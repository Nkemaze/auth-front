import { useState } from 'react'
import '../assets/css/auth.css'

import user_icon from '../assets/user.png'
import email_icon from '../assets/email.png'
import pass_icon from '../assets/view.svg'
import address_icon from '../assets/address.png'
import dob_icon from '../assets/dob.png'
import phone_icon from '../assets/phone.png'
import { Link } from 'react-router-dom';

const Auth = () => {
  const [formData, setFormData] = useState({ fname: '', lname: '', email: '', phone: '', address: '', password: '', dob: '' })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    console.log('Signup form submitted', formData)
    setFormData({ fname: '', lname: '', email: '', phone: '', address: '', password: '', dob: '' })
    window.location.href = '/'
  }

  return (
    <div className='container'>
      <div className="header">
        <div className="text">Sign Up</div>
        <div className="underline"></div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="inputs">
          <div className="first">
            <div className="input">
              <img src={user_icon} alt="" />
              <input type="text" name="fname" placeholder='First-name' value={formData.fname} onChange={handleChange} required/>
            </div>

            <div className="input">
              <img src={user_icon} alt="" />
              <input type="text" name="lname" placeholder='Last-name' value={formData.lname} onChange={handleChange} required/>
            </div>
          </div>

          
          <div className="input">
            <img src={email_icon} alt="" />
            <input type="email" name="email" placeholder='Email' value={formData.email} onChange={handleChange} required/>
          </div>

          <div className="first">
            <div className="input">
              <img src={phone_icon} alt="" />
              <input type="number" name="phone" placeholder='Phone Number' value={formData.phone} onChange={handleChange} required/>
            </div>
            <div className="input">
              <img src={address_icon} alt="" />
              <input type="text" name="address" placeholder='address' value={formData.address} onChange={handleChange} required/>
            </div>
          </div>

          <div className="first">
            <div className="input">
              <img src={pass_icon} alt="" />
              <input type="password" name="password" placeholder='Password' value={formData.password} onChange={handleChange} required/>
            </div>

            <div className="input">
              <img src={dob_icon} alt="" />
              <input type="date" name="dob" placeholder='Date of Birth' value={formData.dob} onChange={handleChange} required/>
            </div>
          </div>
        </div>
        {error && <div className="error-message" style={{ color: 'red', textAlign: 'center', margin: '10px 0' }}>{error}</div>}
        <div className="submit-container">
          <button type="submit" className="submit">Sign Up</button>
          <Link to="/"><div className="submit gray">Login</div></Link>
        </div>
      </form>
    </div>
  )
}

export default Auth

