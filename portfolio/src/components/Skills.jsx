
function Skills() {
  return (
    <section id="skills" className="container py-5" style={{ marginTop: 32 }}>
      <h2 className="text-center mb-4" style={{ fontWeight: 700, color: '#00f2fe' }}>Technical Skills</h2>
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="skills-box mb-4">
            <h4 style={{ color: '#4facfe', fontWeight: 600 }}>Frontend</h4>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: 18 }}>
              <li>HTML / CSS</li>
              <li>JavaScript</li>
              <li>React</li>
              <li>Bootstrap</li>
            </ul>
          </div>
        </div>
        <div className="col-md-5">
          <div className="skills-box mb-4">
            <h4 style={{ color: '#4facfe', fontWeight: 600 }}>Backend</h4>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: 18 }}>
              <li>Node.js</li>
              <li>MongoDB / MySQL</li>
              <li>Python / Flask</li>
              <li>Java</li>
            </ul>
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <a href="#achievements" style={{ color: '#00f2fe', fontSize: 36, display: 'inline-block', animation: 'bounce 2s infinite', textDecoration: 'none' }} title="Scroll to Certificates">
          ↓
        </a>
      </div>
    </section>
  );
}

export default Skills;
