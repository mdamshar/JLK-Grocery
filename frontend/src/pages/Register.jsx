import RegisterForm from '../components/Auth/RegisterForm'

export default function Register() {
  return (
    <div className="register-page">
      <div className="container">
        <RegisterForm />
      </div>

      <style>{`
        .register-page {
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
      `}</style>
    </div>
  )
}
