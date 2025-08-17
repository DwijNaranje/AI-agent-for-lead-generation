export default function Home() {
  return (
    <div className="container">
      <div className="header">
        <h1>LeadGen — Enterprise AI Agent (MVP)</h1>
        <nav className="nav">
          <a href="/leads">Leads</a>
          <a href="/agent">AI Agent</a>
        </nav>
      </div>
      <p>
        Welcome! Use <strong>Leads</strong> to add/view records in your database. Use the <strong>AI Agent</strong> page
        to generate leads based on enterprise requirements.
      </p>
      <p className="dim">
        Subscription: simulated via <code>PLAN</code> in <code>.env</code> (<code>free</code> max 5 per request, <code>pro</code> max 100).
      </p>
    </div>
  );
}
