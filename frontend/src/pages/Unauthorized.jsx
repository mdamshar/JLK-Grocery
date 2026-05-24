import Card from '../components/UI/Card'

export default function Unauthorized() {
  return (
    <div className="unauthorized-page">
      <div className="unauthorized-container">
        <h1 className="error-code">401</h1>
        <h2 className="error-title">Unauthorized</h2>
        <p className="error-message">You don't have permission to access this page</p>
        <a href="/" className="back-link">Go Home</a>
      </div>

      <style>{`
        .unauthorized-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1rem;
          background: linear-gradient(135deg, #f0fdf4 0%, #e0f2fe 100%);
        }

        .unauthorized-container {
          text-align: center;
          background: white;
          padding: 3rem 2rem;
          border-radius: 1rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .error-code {
          margin: 0;
          font-size: 6rem;
          font-weight: 700;
          color: #EF4444;
          line-height: 1;
        }

        .error-title {
          margin: 1rem 0;
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
        }

        .error-message {
          margin: 0 0 2rem;
          color: #6b7280;
        }

        .back-link {
          display: inline-block;
          padding: 0.75rem 1.5rem;
          background: #1FAE4B;
          color: white;
          border-radius: 0.5rem;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .back-link:hover {
          background: #15803d;
        }
      `}</style>
    </div>
  )
}
