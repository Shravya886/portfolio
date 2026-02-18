function About() {
	return (
		<section id="about" className="container py-5" style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16, marginTop: 32 }}>
			<h2 className="text-center mb-4" style={{ color: '#00f2fe', fontWeight: 800, letterSpacing: 2, fontSize: 36 }}>About Me</h2>
			<div className="text-center" style={{ maxWidth: 700, margin: '0 auto', color: '#fff', fontSize: 20, lineHeight: 1.7, fontWeight: 500 }}>
				<span style={{ fontSize: 28, color: '#4facfe', fontWeight: 700 }}>Hi, I’m Shravya <span role="img" aria-label="wave">👋</span></span>
				<div style={{ marginTop: 24 }}>
					<a href="/resume.pdf" download className="btn btn-custom" style={{ fontSize: 18, padding: '10px 32px', borderRadius: 30, background: 'linear-gradient(90deg, #00f2fe, #4facfe)', color: '#fff', fontWeight: 600, textDecoration: 'none', boxShadow: '0 2px 12px rgba(0,242,254,0.08)' }}>
						Download Resume
					</a>
				</div>
				<div style={{ margin: '24px 0 0 0' }}>
					I am a <span style={{ color: '#00f2fe', fontWeight: 700 }}>Computer Science student</span> passionate about technology and continuous learning.<br /><br />
					<span style={{ color: '#4facfe', fontWeight: 600 }}>I enjoy solving problems, exploring new tools, and improving my skills every day.</span><br /><br />
					I am dedicated, hardworking, and believe in <span style={{ color: '#00f2fe', fontWeight: 700 }}>consistency, teamwork, and growth</span>.<br /><br />
					I love taking on challenges that help me learn something new and become better both technically and personally.<br /><br />
					<span style={{ color: '#00f2fe', fontWeight: 700 }}>My goal</span> is to build a strong career in tech where I can contribute, learn, and grow with innovative ideas.
				</div>
			</div>
			<div style={{ textAlign: 'center', marginTop: 32 }}>
				<a href="#projects" style={{ color: '#00f2fe', fontSize: 36, display: 'inline-block', animation: 'bounce 2s infinite', textDecoration: 'none' }} title="Scroll to Projects">
					↓
				</a>
			</div>
		</section>
	);
}

export default About;