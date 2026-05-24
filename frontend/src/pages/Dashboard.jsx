import { useAuth } from '../hooks/useAuth'
import { Link } from 'react-router-dom'
import Card from '../components/UI/Card'
import { User, Package, MapPin, Bell, LogOut } from 'lucide-react'

export default function Dashboard() {
  const { user, logout } = useAuth()

  const menuItems = [
    { icon: User, label: 'Profile', href: '/profile' },
    { icon: Package, label: 'Orders', href: '/orders' },
    { icon: MapPin, label: 'Addresses', href: '/addresses' },
    { icon: Bell, label: 'Notifications', href: '/notifications' },
  ]

  return (
    <div className="dashboard-page">
      <h1 className="page-title">Dashboard</h1>

      <div className="dashboard-grid">
        {/* User Info Card */}
        <Card className="user-card">
          <h2>Welcome, {user?.firstName}!</h2>
          <p className="user-email">{user?.email}</p>
        </Card>

        {/* Menu Items */}
        <div className="menu-grid">
          {menuItems.map((item) => (
            <Link key={item.label} to={item.href}>
              <Card className="menu-card" hover>
                <item.icon size={32} className="menu-icon" />
                <p className="menu-label">{item.label}</p>
              </Card>
            </Link>
          ))}
        </div>

        {/* Logout */}
        <button onClick={logout} className="logout-btn">
          <LogOut size={20} />
          Logout
        </button>
      </div>

      <style>{`
        .dashboard-page {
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
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .user-card {
          background: linear-gradient(135deg, #f0fdf4 0%, #e0f2fe 100%);
        }

        .user-card h2 {
          margin: 0 0 0.5rem;
          font-size: 1.5rem;
          font-weight: 700;
          color: #1f2937;
        }

        .user-email {
          margin: 0;
          color: #6b7280;
        }

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1.5rem;
        }

        .menu-grid a {
          text-decoration: none;
        }

        .menu-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem 1rem;
          min-height: 150px;
        }

        .menu-icon {
          color: #1FAE4B;
          margin-bottom: 1rem;
        }

        .menu-label {
          margin: 0;
          font-weight: 600;
          color: #1f2937;
        }

        .logout-btn {
          background: #EF4444;
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          cursor: pointer;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
          align-self: flex-start;
        }

        .logout-btn:hover {
          background: #dc2626;
        }

        @media (max-width: 768px) {
          .menu-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  )
}
