
function Home() {
  return (
    <section id="home" className="container text-center py-5" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <h1 style={{ fontWeight: 800, fontSize: 48, color: '#041717', marginBottom: 16 }}>Hi, I'm Shravya <span role="img" aria-label="wave">👋</span></h1>
      <p style={{ fontSize: 22, color: '#fff', opacity: 0.85 }}>Aspiring Software Developer & Problem Solver</p>
      <div style={{ marginTop: 24 }}>
        <a href="#projects" className="btn btn-custom mt-3" style={{ fontSize: 20, padding: '10px 32px', borderRadius: 30, background: 'linear-gradient(90deg, #00f2fe, #4facfe)', color: '#fff', fontWeight: 600, textDecoration: 'none', boxShadow: '0 2px 12px rgba(0,242,254,0.08)' }}>
          View My Work
        </a>
      </div>

      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <a href="#about" style={{ color: '#00f2fe', fontSize: 36, display: 'inline-block', animation: 'bounce 2s infinite', textDecoration: 'none' }} title="Scroll to About">
          ↓
        </a>
      </div>
    </section>
  );
}

export default Home;