import './App.css'

const items = [
  { name: 'Cappuccino', quantity: 2, price: 525 },
  { name: 'Butter croissant', quantity: 2, price: 375 },
  { name: 'Chocolate cookie', quantity: 1, price: 250 },
]

const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0)
const tax = Math.round(subtotal * 0.08)
const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})
const receiptDate = new Date()
const formatPrice = (cents) => currency.format(cents / 100)

function App() {
  return (
    <main className="page">
      <article className="receipt" aria-labelledby="receipt-title">
        <header className="receipt-header">
          <p className="eyebrow">Freshly brewed, always</p>
          <h1 id="receipt-title">Corner Cafe</h1>
          <address>
            125 Market Street
            <br />
            Portland, OR 97205
          </address>
        </header>

        <div className="receipt-meta">
          <span>Receipt #1048</span>
          <time dateTime={receiptDate.toISOString()}>
            {new Intl.DateTimeFormat('en-US', {
              dateStyle: 'medium',
              timeStyle: 'short',
            }).format(receiptDate)}
          </time>
        </div>

        <section className="order" aria-labelledby="order-title">
          <h2 id="order-title" className="visually-hidden">
            Order items
          </h2>
          <ul className="items">
            {items.map((item) => (
              <li className="item" key={item.name}>
                <span className="item-name">
                  <span>{item.name}</span>
                  <span className="quantity">× {item.quantity}</span>
                </span>
                <span>{formatPrice(item.quantity * item.price)}</span>
              </li>
            ))}
          </ul>

          <dl className="totals">
            <div>
              <dt>Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div>
              <dt>Tax</dt>
              <dd>{formatPrice(tax)}</dd>
            </div>
            <div className="total">
              <dt>Total</dt>
              <dd>{formatPrice(subtotal + tax)}</dd>
            </div>
          </dl>
        </section>

        <footer className="receipt-footer">
          <p>Thanks for stopping by!</p>
          <p className="footer-note">We hope to see you again soon.</p>
        </footer>
      </article>
    </main>
  )
}

export default App
