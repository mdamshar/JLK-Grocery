import Card from '../components/UI/Card'

export default function Addresses() {
  return (
    <div className="addresses-page">
      <h1 className="page-title">My Addresses</h1>

      <Card>
        <p style={{ textAlign: 'center', color: '#6b7280' }}>
          Address management coming soon...
        </p>
      </Card>

      <style>{`
        .addresses-page {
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
      `}</style>
    </div>
  )
}
