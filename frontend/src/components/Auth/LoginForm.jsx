import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useForm } from '../../hooks/useForm'
import { validateEmail, validatePassword } from '../../utils/validators'
import Button from '../UI/Button'
import Input from '../UI/Input'
import Card from '../UI/Card'
import toast from 'react-hot-toast'

export default function LoginForm() {
  const navigate = useNavigate()
  const { login, loading, error } = useAuth()
  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useForm(
    { email: '', password: '' },
    async (values) => {
      const result = await login(values)
      if (result.payload) {
        toast.success('Login successful!')
        navigate('/dashboard')
      }
    },
    (values) => {
      const errors = {}
      if (!values.email) errors.email = 'Email is required'
      else if (!validateEmail(values.email)) errors.email = 'Invalid email'
      if (!values.password) errors.password = 'Password is required'
      else if (!validatePassword(values.password)) errors.password = 'Password must be at least 8 characters'
      return errors
    }
  )

  return (
    <Card className="login-form-container">
      <h2 className="form-title">Login to Your Account</h2>
      
      {error && <div className="error-alert">{error}</div>}

      <form onSubmit={handleSubmit} className="login-form">
        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="your@email.com"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
          touched={touched.email}
          required
        />

        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Enter your password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.password}
          touched={touched.password}
          required
        />

        <Link to="/forgot-password" className="forgot-password-link">
          Forgot Password?
        </Link>

        <Button
          type="submit"
          loading={loading}
          className="login-btn"
          style={{
            width: '100%',
            marginTop: '1rem',
          }}
        >
          Login
        </Button>
      </form>

      <div className="form-footer">
        Don't have an account? <Link to="/register">Register here</Link>
      </div>

      <style>{`
        .login-form-container {
          max-width: 400px;
          margin: 0 auto;
          padding: 2rem;
        }

        .form-title {
          margin: 0 0 1.5rem;
          text-align: center;
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937;
        }

        .error-alert {
          padding: 1rem;
          background: #FEE2E2;
          color: #DC2626;
          border-radius: 0.5rem;
          margin-bottom: 1rem;
          font-size: 0.95rem;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .forgot-password-link {
          text-decoration: none;
          color: #1FAE4B;
          font-size: 0.9rem;
          transition: color 0.3s ease;
        }

        .forgot-password-link:hover {
          color: #15803d;
        }

        .login-btn {
          background: #1FAE4B;
          color: white;
        }

        .form-footer {
          text-align: center;
          margin-top: 1.5rem;
          color: #6b7280;
          font-size: 0.95rem;
        }

        .form-footer a {
          color: #1FAE4B;
          text-decoration: none;
        }

        .form-footer a:hover {
          text-decoration: underline;
        }
      `}</style>
    </Card>
  )
}
