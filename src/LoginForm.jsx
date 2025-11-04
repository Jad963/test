
import React from 'react'
import './LoginForm.css'

// import emailIcon from '../Assets/mail.png'
// import passwordIcon from '../Assets/password.png'
// import googleIcon from '../Assets/search.png'

const LoginForm = () => {
  return (
    <div className='main-container'>
      <div className="side-panel">
        <h1>Start Your Journey with Us</h1>
      </div>

      <div className='login-panel'>
        <button className='close-button'>&times;</button>
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p className="login-subtitle">Sign in to your account</p>
        </div>

        <div className="inputs-container">
          <div className="input-group">
            <label htmlFor="email-input">Email</label>
            <div className="input-field">
              {/* <img src={emailIcon} alt="Email icon" /> */}
              <input type="email" id="email-input" placeholder="user@example.com" />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="password-input">Password</label>
            <div className="input-field">
              {/* <img src={passwordIcon} alt="Password icon" /> */}
              <input type="password" id="password-input" placeholder="Enter your password" />
            </div>
          </div>
        </div>

        <div className="form-options">
          <label className="remember-me">
            <input type="checkbox" defaultChecked />
            Remember me
          </label>
          <a href="#" className="forgot-password">Forgot Password</a>
        </div>
        
        <div className="submit-container">
          <button className="submit-button main-sign-in">Sign in</button>
        </div>

        <div className="or-divider">
            <span>or</span>
        </div>

        <button className="google-sign-in-button">
            {/* <img src={googleIcon} alt="Google icon" className="google-icon" /> */}
            Sign in with Google
        </button>

        <p className="signup-prompt">
            Don't have an account? <a href="#" className='signup-link'>Sign up</a>
        </p>

      </div>
    </div>
  )
}

export default LoginForm

