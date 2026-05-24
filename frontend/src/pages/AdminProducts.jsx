import Card from '../components/UI/Card'

const adminPages = [
  { name: 'Products', href: '/admin/products' },
  { name: 'Orders', href: '/admin/orders' },
  { name: 'Customers', href: '/admin/customers' },
  { name: 'Analytics', href: '/admin/analytics' },
  { name: 'Coupons', href: '/admin/coupons' },
  { name: 'Banners', href: '/admin/banners' },
]

export default function AdminPanel() {
  return (
    <div style={{ padding: '2rem 1.5rem', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ margin: '0 0 2rem', fontSize: '2rem', fontWeight: 700 }}>Admin Pages</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        {adminPages.map((page) => (
          <a key={page.name} href={page.href} style={{ textDecoration: 'none' }}>
            <Card hover>
              <p style={{ margin: 0, fontWeight: 600, color: '#1f2937' }}>{page.name}</p>
            </Card>
          </a>
        ))}
      </div>
    </div>
  )
}
