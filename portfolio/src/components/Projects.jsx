
function Projects() {
  // Replace src with your project screenshot paths in public or assets
  const projects = [
    {
      title: 'Finance Tracker',
      description: 'A full-stack web application developed to manage daily income and expenses efficiently. Users can add, edit, and delete transactions and view financial summaries.\n\nTechnologies: HTML, CSS, JavaScript, Node.js, MySQL',
      // img: '/assets/finance-tracker.png', // Remove or add your image path if available
    },
    {
      title: 'AI Stroke Prediction',
      description: 'A machine learning web application that predicts stroke risk based on user health data using Logistic Regression. The system provides a clear prediction result through a simple user interface.\n\nTechnologies: Python, Flask API, React.js, MongoDB',
      // img: '/assets/ai-stroke-prediction.png', // Remove or add your image path if available
    },
  ];
  return (
    <section id="projects" className="py-5" style={{ background: 'rgba(0,0,0,0.08)', borderRadius: 16, marginTop: 32 }}>
      <div className="container">
        <h2 className="text-center mb-4" style={{ fontWeight: 700, color: '#00f2fe' }}>Projects</h2>
        <div className="row justify-content-center">
          {projects.map((project, idx) => (
            <div className="col-md-5 mb-4" key={idx}>
              <div className="card shadow h-100">
                {/* Add an image here if you have a valid path, otherwise leave this out to avoid broken images */}
                <div className="card-body">
                  <h5 style={{ color: '#4facfe', fontWeight: 600 }}>{project.title}</h5>
                  {project.description.split('\n\n').map((desc, i) => {
                    if (desc.startsWith('Technologies:')) {
                      return (
                        <div key={i} style={{ color: '#00f2fe', fontWeight: 'bold', marginTop: 8 }}>
                          <span style={{ fontWeight: 'bold' }}>Technologies:</span>{desc.replace('Technologies:', '')}
                        </div>
                      );
                    }
                    return (
                      <div key={i} style={{ color: '#fff', fontSize: 16 }}>{desc}</div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 32 }}>
        <a href="#skills" style={{ color: '#00f2fe', fontSize: 36, display: 'inline-block', animation: 'bounce 2s infinite', textDecoration: 'none' }} title="Scroll to Skills">
          ↓
        </a>
      </div>
    </section>
  );
}

export default Projects;