import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { validatePassword } from '../utils/validators'
import Button from '../components/UI/Button'
import Input from '../components/UI/Input'
import Card from '../components/UI/Card'
import toast from 'react-hot-toast'

export default function ResetPassword() {
  const { token } = useParams()
  const navigate = useNavigate()
  const [values, setValues] = useState({ password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const { reset, loading } = useAuth()

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = {}

    if (!values.password) newErrors.password = 'Password is required'
    else if (!validatePassword(values.password)) newErrors.password = 'Password must be at least 8 characters'

    if (values.password !== values.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      const result = await reset(token, values.password)
      if (result.payload) {
        toast.success('Password reset successful!')
        navigate('/login')
      }
    }
  }

  return (
    <div className="reset-password-page">
      <div className="container">
        <Card className="reset-password-card">
          <h2 className="page-title">Reset Your Password</h2>

          <form onSubmit={handleSubmit} className="reset-form">
            <Input
              label="New Password"
              type="password"
              name="password"
              placeholder="At least 8 characters"
              value={values.password}
              onChange={handleChange}
              error={errors.password}
              required
            />

            <Input
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              placeholder="Re-enter password"
              value={values.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              required
            />

            <Button
              type="submit"
              loading={loading}
              style={{ width: '100%', marginTop: '1rem' }}
            >
              Reset Password
            </Button>
          </form>
        </Card>
      </div>

      <style>{`
        .reset-password-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #f0fdf4 0%, #e0f2fe 100%);
          padding: 2rem 1rem;
        }

        .container {
          width: 100%;
          max-width: 1400px;
        }

        .reset-password-card {
          max-width: 400px;
          margin: 0 auto;
          padding: 2rem;
        }

        .page-title {
          margin: 0 0 1.5rem;
          text-align: center;
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937;
        }

        .reset-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
      `}</style>
    </div>
  )
}
