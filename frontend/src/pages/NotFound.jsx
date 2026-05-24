import Card from '../components/UI/Card'

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="not-found-container">
        <h1 className="error-code">404</h1>
        <h2 className="error-title">Page Not Found</h2>
        <p className="error-message">The page you're looking for doesn't exist</p>
        <a href="/" className="back-link">Go Home</a>
      </div>

      <style>{`
        .not-found-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1rem;
          background: linear-gradient(135deg, #f0fdf4 0%, #e0f2fe 100%);
        }

        .not-found-container {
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
          color: #1FAE4B;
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
