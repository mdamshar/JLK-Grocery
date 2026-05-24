import Card from '../components/UI/Card'

export default function Notifications() {
  return (
    <div className="notifications-page">
      <h1 className="page-title">Notifications</h1>

      <Card>
        <p style={{ textAlign: 'center', color: '#6b7280' }}>
          No notifications at the moment
        </p>
      </Card>

      <style>{`
        .notifications-page {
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
