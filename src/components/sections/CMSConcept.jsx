const ROWS = [
  { sku: 'GG-0421', product: 'Custom Sunburst — Flame Maple', stock: '6', price: '$14,800', status: 'Live' },
  { sku: 'GG-0422', product: 'Andromeda — Void Carbon', stock: '2', price: '$22,400', status: 'Live' },
  { sku: 'GG-0423', product: 'Solstice VII — Meteor Inlay', stock: '0', price: '$38,000', status: 'Waitlist' },
  { sku: 'FT-01', product: 'FT-1 Finger Protector · 6 sizes', stock: '1240', price: '$89', status: 'Live' },
]

const SIDEBAR = ['Overview', 'Products', 'Media library', 'Editorial', 'Orders', 'Fulfilment', 'Customers']

export default function CMSConcept() {
  return (
    <section className="section cms-concept">
      <div className="container">
        <p className="section-label">03 — Atelier CMS Concept</p>
        <h2 className="section-title">One console. Every planet.</h2>
        <p className="cms-sub">
          A concept view of the internal system for managing products, photography, editorial copy, and orders.
        </p>
        <div className="cms-mock">
          <div className="cms-topbar">
            <span>atelier.galaxyguitar.com / admin</span>
            <span>Signed in — Þóra L.</span>
          </div>
          <div className="cms-body">
            <aside className="cms-sidebar">
              <p className="cms-sidebar-title">Workspace</p>
              <ul>
                {SIDEBAR.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
            <div className="cms-main">
              <div className="cms-stats">
                <div><span>Today</span><strong>$48,240</strong><em>▲ 12.4% vs yest</em></div>
                <div><span>Orders</span><strong>1,284</strong><em>24h</em></div>
                <div><span>Countries</span><strong>84</strong><em>active</em></div>
                <div><span>In studio</span><strong>17</strong><em>builds</em></div>
                <div><span>Waitlist</span><strong>612</strong><em>reserving</em></div>
              </div>
              <table className="cms-table">
                <thead>
                  <tr>
                    <th>SKU</th><th>Product</th><th>Stock</th><th>Price</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((r) => (
                    <tr key={r.sku}>
                      <td>{r.sku}</td>
                      <td>{r.product}</td>
                      <td>{r.stock}</td>
                      <td>{r.price}</td>
                      <td><span className={`pill ${r.status.toLowerCase()}`}>{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
