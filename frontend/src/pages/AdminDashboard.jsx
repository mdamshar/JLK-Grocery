import Card from '../components/UI/Card'

export default function AdminDashboard() {
  return (
    <div className="admin-dashboard-page">
      <h1 className="page-title">Admin Dashboard</h1>

      <div className="dashboard-grid">
        {[
          { label: 'Total Orders', value: '1,234', trend: '+12%' },
          { label: 'Total Revenue', value: '₹45,890', trend: '+8%' },
          { label: 'Total Customers', value: '567', trend: '+5%' },
          { label: 'Products', value: '234', trend: '+3%' },
        ].map((item) => (
          <Card key={item.label} className="stat-card">
            <p className="stat-label">{item.label}</p>
            <p className="stat-value">{item.value}</p>
            <p className="stat-trend">{item.trend} vs last month</p>
          </Card>
        ))}
      </div>

      <style>{`
        .admin-dashboard-page {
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

        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .stat-card {
          padding: 2rem 1.5rem;
          text-align: center;
        }

        .stat-label {
          margin: 0;
          color: #6b7280;
          font-size: 0.95rem;
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .stat-value {
          margin: 0.5rem 0;
          font-size: 2rem;
          font-weight: 700;
          color: #1FAE4B;
        }

        .stat-trend {
          margin: 0.5rem 0 0;
          color: #10B981;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
