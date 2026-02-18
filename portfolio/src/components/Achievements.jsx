function Achievements() {
  return (
    <section id="achievements" className="container py-5" style={{ marginTop: 32 }}>
      <h2 className="text-center mb-4" style={{ fontWeight: 700, color: '#00f2fe' }}>Achievements & MileStones</h2>
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow p-4" style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16 }}>
            <div style={{ marginBottom: 24 }}>
              <h5 style={{ color: '#4facfe', fontWeight: 600 }}>Bachelor of Technology (B.Tech)</h5>
              <div style={{ color: '#00f2fe', fontSize: 18, fontWeight: 500 }}>JNTU College of Engineering Manthani</div>
              <div style={{ color: '#fff', fontSize: 16 }}>Currently Pursuing – 3rd Year</div>
              <div style={{ color: '#b2b2b2', fontSize: 15, marginTop: 6 }}>
                Building strong knowledge in programming, data structures, databases, and web technologies. Practical projects and coursework strengthen both technical and problem-solving skills.
              </div>
            </div>
            <div style={{ marginBottom: 24 }}>
              <h5 style={{ color: '#4facfe', fontWeight: 600 }}>Intermediate (Higher Secondary Education)</h5>
              <div style={{ color: '#00f2fe', fontSize: 18, fontWeight: 500 }}>Alphores Junior College, Karimnagar</div>
              <div style={{ color: '#b2b2b2', fontSize: 15, marginTop: 6 }}>
                Completed with focus on Mathematics, Physics, and Chemistry, developing analytical thinking and a strong academic foundation.
              </div>
            </div>
            <div>
              <h5 style={{ color: '#4facfe', fontWeight: 600 }}>Secondary School Certificate (SSC)</h5>
              <div style={{ color: '#00f2fe', fontSize: 18, fontWeight: 500 }}>Vani Niketan Bala Vihar, Karimnagar</div>
              <div style={{ color: '#b2b2b2', fontSize: 15, marginTop: 6 }}>
                Completed schooling with a strong academic record and active participation in academic activities, building discipline and foundational knowledge.
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <a href="#contact" style={{ color: '#00f2fe', fontSize: 36, display: 'inline-block', animation: 'bounce 2s infinite', textDecoration: 'none' }} title="Scroll to Contact">
          ↓
        </a>
      </div>
    </section>
  );
}

export default Achievements;
