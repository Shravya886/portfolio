

function Certificates() {
  // Place your certificate image in src/assets/certificate1.jpg
  return (
    <section id="certificates" className="container py-5" style={{ marginTop: 32 }}>
      <h2 className="text-center mb-4" style={{ fontWeight: 700, color: '#00f2fe' }}>Certificates</h2>
      <div className="row justify-content-center">
        <div className="col-md-6 mb-4">
          <div className="card shadow h-100">
            <img src="/certificate1.jpg" alt="Certificate" style={{ width: '100%', borderRadius: 12, objectFit: 'contain', maxHeight: 400, background: '#fff', display: 'block', margin: '0 auto' }} onError={e => { e.target.onerror = null; e.target.alt = 'Certificate image not found'; e.target.style.display = 'none'; }} />
            <div className="card-body text-center">
              <h5 style={{ color: '#4facfe', fontWeight: 600 }}>Smart India Hackathon 2024 - Internal Hackathon</h5>
            </div>
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <a href="#achievements" style={{ color: '#00f2fe', fontSize: 36, display: 'inline-block', animation: 'bounce 2s infinite', textDecoration: 'none' }} title="Scroll to Achievements">
          ↓
        </a>
      </div>
    </section>
  );
}

export default Certificates;
