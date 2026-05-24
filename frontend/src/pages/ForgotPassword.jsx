import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { validateEmail } from '../utils/validators'
import Button from '../components/UI/Button'
import Input from '../components/UI/Input'
import Card from '../components/UI/Card'
import toast from 'react-hot-toast'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const { forgot, loading } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !validateEmail(email)) {
      toast.error('Please enter a valid email')
      return
    }
    const result = await forgot(email)
    if (result.payload) {
      setSubmitted(true)
      toast.success('Check your email for reset link')
    }
  }

  return (
    <div className="forgot-password-page">
      <div className="container">
        <Card className="forgot-password-card">
          <h2 className="page-title">Reset Your Password</h2>

          {submitted ? (
            <div className="success-message">
              <p className="success-icon">✓</p>
              <p className="success-text">
                Password reset link sent to {email}
              </p>
              <p className="success-desc">
                Check your email for instructions to reset your password
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="forgot-form">
              <p className="form-desc">
                Enter your email address and we'll send you a link to reset your password
              </p>

              <Input
                label="Email Address"
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Button
                type="submit"
                loading={loading}
                style={{ width: '100%', marginTop: '1rem' }}
              >
                Send Reset Link
              </Button>
            </form>
          )}
        </Card>
      </div>

      <style>{`
        .forgot-password-page {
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

        .forgot-password-card {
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

        .form-desc {
          text-align: center;
          color: #6b7280;
          margin-bottom: 1.5rem;
        }

        .success-message {
          text-align: center;
          padding: 2rem 0;
        }

        .success-icon {
          font-size: 3rem;
          margin: 0 0 1rem;
          display: block;
          color: #10B981;
        }

        .success-text {
          margin: 0 0 0.5rem;
          font-size: 1.125rem;
          font-weight: 600;
          color: #1f2937;
        }

        .success-desc {
          margin: 0;
          color: #6b7280;
        }

        .forgot-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
      `}</style>
    </div>
  )
}
