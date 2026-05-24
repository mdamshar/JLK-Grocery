import { useState } from 'react'
import { useForm } from '../hooks/useForm'
import { validateEmail } from '../utils/validators'
import Button from '../components/UI/Button'
import Input from '../components/UI/Input'
import Card from '../components/UI/Card'
import { useAuth } from '../hooks/useAuth'
import toast from 'react-hot-toast'

export default function Profile() {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)

  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useForm(
    {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
    },
    async (values) => {
      toast.success('Profile updated successfully!')
      setIsEditing(false)
    },
    (values) => {
      const errors = {}
      if (!values.firstName) errors.firstName = 'First name is required'
      if (!values.lastName) errors.lastName = 'Last name is required'
      if (!values.email) errors.email = 'Email is required'
      else if (!validateEmail(values.email)) errors.email = 'Invalid email'
      return errors
    }
  )

  return (
    <div className="profile-page">
      <h1 className="page-title">My Profile</h1>

      <Card className="profile-card">
        <div className="profile-header">
          <h2>Personal Information</h2>
          {!isEditing && (
            <Button onClick={() => setIsEditing(true)} size="sm">
              Edit Profile
            </Button>
          )}
        </div>

        {isEditing ? (
          <form onSubmit={handleSubmit} className="profile-form">
            <div className="form-row">
              <Input
                label="First Name"
                name="firstName"
                value={values.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.firstName}
                touched={touched.firstName}
              />
              <Input
                label="Last Name"
                name="lastName"
                value={values.lastName}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errors.lastName}
                touched={touched.lastName}
              />
            </div>

            <Input
              label="Email"
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              touched={touched.email}
            />

            <Input
              label="Phone"
              name="phone"
              value={values.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.phone}
              touched={touched.phone}
            />

            <div className="form-actions">
              <Button type="submit">Save Changes</Button>
              <Button variant="secondary" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
            </div>
          </form>
        ) : (
          <div className="profile-info">
            <div className="info-item">
              <span className="info-label">Name:</span>
              <span>{user?.firstName} {user?.lastName}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email:</span>
              <span>{user?.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Phone:</span>
              <span>{user?.phone || 'Not provided'}</span>
            </div>
          </div>
        )}
      </Card>

      <style>{`
        .profile-page {
          padding: 2rem 1.5rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .page-title {
          margin: 0 0 2rem;
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
        }

        .profile-card {
          max-width: 600px;
        }

        .profile-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #e5e7eb;
        }

        .profile-header h2 {
          margin: 0;
          font-size: 1.25rem;
        }

        .profile-form,
        .profile-info {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-actions {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }

        .info-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          background: #f9fafb;
          border-radius: 0.5rem;
        }

        .info-label {
          font-weight: 600;
          color: #6b7280;
        }

        @media (max-width: 480px) {
          .form-row {
            grid-template-columns: 1fr;
          }

          .profile-header {
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start;
          }

          .form-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  )
}
