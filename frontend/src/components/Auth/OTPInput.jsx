import { useState } from 'react'
import Button from '../UI/Button'
import Input from '../UI/Input'
import Card from '../UI/Card'

export default function OTPInput({ email, onVerify, loading }) {
  const [otp, setOtp] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (otp.length !== 6) {
      alert('Please enter a valid 6-digit OTP')
      return
    }
    onVerify(otp)
  }

  return (
    <Card className="otp-container">
      <h2 className="otp-title">Verify Your Email</h2>
      <p className="otp-description">
        We've sent a 6-digit OTP to {email}
      </p>

      <form onSubmit={handleSubmit} className="otp-form">
        <Input
          label="Enter OTP"
          type="text"
          maxLength="6"
          placeholder="000000"
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
          required
        />

        <Button type="submit" loading={loading} style={{ width: '100%' }}>
          Verify OTP
        </Button>
      </form>

      <style>{`
        .otp-container {
          max-width: 400px;
          margin: 0 auto;
          padding: 2rem;
          text-align: center;
        }

        .otp-title {
          margin: 0 0 0.5rem;
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937;
        }

        .otp-description {
          margin: 0 0 1.5rem;
          color: #6b7280;
          font-size: 0.95rem;
        }

        .otp-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
      `}</style>
    </Card>
  )
}
