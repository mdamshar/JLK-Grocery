import LoginForm from '../components/Auth/LoginForm'

export default function Login() {
  return (
    <div className="login-page">
      <div className="container">
        <LoginForm />
      </div>

      <style>{`
        .login-page {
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
