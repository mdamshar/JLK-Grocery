import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useForm } from '../../hooks/useForm'
import { validateEmail, validatePassword, validatePhoneNumber } from '../../utils/validators'
import Button from '../UI/Button'
import Input from '../UI/Input'
import Card from '../UI/Card'
import toast from 'react-hot-toast'

export default function RegisterForm() {
  const navigate = useNavigate()
  const { register, loading, error } = useAuth()
  const [agreedToTerms, setAgreedToTerms] = useState(false)

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useForm(
    { 
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    },
    async (values) => {
      if (!agreedToTerms) {
        toast.error('Please agree to terms and conditions')
        return
      }
      if (values.password !== values.confirmPassword) {
        toast.error('Passwords do not match')
        return
      }
      const result = await register(values)
      if (result.payload) {
        toast.success('Registration successful! Please verify OTP')
        navigate('/otp-verification', { state: { email: values.email } })
      }
    },
    (values) => {
      const errors = {}
      if (!values.firstName) errors.firstName = 'First name is required'
      if (!values.lastName) errors.lastName = 'Last name is required'
      if (!values.email) errors.email = 'Email is required'
      else if (!validateEmail(values.email)) errors.email = 'Invalid email'
      if (!values.phone) errors.phone = 'Phone is required'
      else if (!validatePhoneNumber(values.phone)) errors.phone = 'Invalid phone number'
      if (!values.password) errors.password = 'Password is required'
      else if (!validatePassword(values.password)) errors.password = 'Password must be at least 8 characters'
      if (values.confirmPassword !== values.password) errors.confirmPassword = 'Passwords do not match'
      return errors
    }
  )

  return (
    <Card className="register-form-container">
      <h2 className="form-title">Create Your Account</h2>
      
      {error && <div className="error-alert">{error}</div>}

      <form onSubmit={handleSubmit} className="register-form">
        <div className="form-row">
          <Input
            label="First Name"
            type="text"
            name="firstName"
            placeholder="John"
            value={values.firstName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.firstName}
            touched={touched.firstName}
            required
          />
          <Input
            label="Last Name"
            type="text"
            name="lastName"
            placeholder="Doe"
            value={values.lastName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.lastName}
            touched={touched.lastName}
            required
          />
        </div>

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
          label="Phone Number"
          type="tel"
          name="phone"
          placeholder="9876543210"
          value={values.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.phone}
          touched={touched.phone}
          required
        />

        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="At least 8 characters"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.password}
          touched={touched.password}
          required
        />

        <Input
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          placeholder="Re-enter password"
          value={values.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.confirmPassword}
          touched={touched.confirmPassword}
          required
        />

        <label className="terms-checkbox">
          <input
            type="checkbox"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
          />
          <span>I agree to the Terms and Conditions and Privacy Policy</span>
        </label>

        <Button
          type="submit"
          loading={loading}
          className="register-btn"
          style={{
            width: '100%',
            marginTop: '1rem',
          }}
        >
          Register
        </Button>
      </form>

      <div className="form-footer">
        Already have an account? <Link to="/login">Login here</Link>
      </div>

      <style>{`
        .register-form-container {
          max-width: 500px;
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

        .register-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .terms-checkbox {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          cursor: pointer;
          font-size: 0.9rem;
          color: #6b7280;
        }

        .terms-checkbox input {
          margin-top: 0.25rem;
          cursor: pointer;
          accent-color: #1FAE4B;
        }

        .register-btn {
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

        @media (max-width: 480px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </Card>
  )
}
