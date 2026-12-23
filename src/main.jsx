import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Menu, X, Code2, Sparkles, GraduationCap, BriefcaseBusiness, ExternalLink, Camera } from "lucide-react";
import "./style.css";

const projects = [
  {
    title: "Smart Restricted Area Monitoring System",
    type: "AI · Computer Vision",
    description: "A smart monitoring solution that uses face recognition and computer vision to identify authorized and unauthorized people in restricted areas. It supports administrator alerts and authorization decisions.",
    tech: ["Python", "Django", "OpenCV", "Face Recognition", "YOLO", "SQLite"],
    details: "The system combines face recognition with object/person detection to assist restricted-area monitoring. It presents camera evaluations on a dashboard and can notify an administrator when a person needs review.",
    github: "https://github.com/Vishalakshi123-mk"
  },
  {
    title: "EcoTrack",
    type: "Full Stack · Sustainability",
    description: "A municipal waste complaint and resolution system that helps citizens report waste issues and follow complaint status through a dashboard.",
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap"],
    details: "Citizens can register, submit complaints with location and photo, and track resolution. The system includes dashboards, status updates, recycling tips, FAQs, and administration features.",
    github: "https://github.com/Vishalakshi123-mk"
  }
];
const skillGroups = [
  { label: "Programming", skills: ["Python", "C", "JavaScript"] },
  { label: "Web Development", skills: ["HTML", "CSS", "React", "Django", "PHP"] },
  { label: "Data & Database", skills: ["Data Science", "Pandas", "NumPy", "SQL", "MongoDB", "MySQL"] },
  { label: "Tools", skills: ["Git", "GitHub", "VS Code", "XAMPP"] }
];

function App() {
  const [selected, setSelected] = useState(null);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  return (
    <div>
      <header className="nav">
        <a className="brand" href="#home" onClick={closeMenu}>VK<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {["About", "Education", "Skills", "Projects", "Experience", "Contact"].map(x => <a key={x} href={"#"+x.toLowerCase()} onClick={closeMenu}>{x}</a>)}
          <a className="nav-cta" href="/assets/Vishalakshi-Resume.pdf" download><Download size={15}/> Resume</a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot"/> COMPUTER SCIENCE ENGINEERING · 2027</p>
            <h1>Hi, I'm <em>Vishalakshi</em>.<br/>I build ideas into<br/>useful technology.</h1>
            <p className="hero-sub">Python & Data Science enthusiast · Aspiring Software Developer</p>
            <p className="intro">I’m a Computer Science Engineering student who enjoys learning, solving problems, and creating practical web and AI-based applications.</p>
            <div className="hero-actions">
              <a className="button dark" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button light" href="/assets/Vishalakshi-Resume.pdf" download><Download size={17}/> Download resume</a>
            </div>
            <div className="social-row">
              <a href="https://github.com/Vishalakshi123-mk" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
              <a href="https://linkedin.com/in/vishalakshi-kalaburgi-webdeveloper" target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <span className="muted">(add your profile URL)</span></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="photo-frame">
              <img src="/assets/profile.jpg" alt="Vishalakshi Kalaburgi profile" onError={e => {e.currentTarget.style.display="none"; e.currentTarget.nextSibling.style.display="flex";}}/>
              <div className="photo-placeholder"><Camera size={30}/><span>Add your profile photo</span><small>public/assets/profile.jpg</small></div>
              <button className="photo-view" onClick={() => setPhotoOpen(true)}>View photo <ArrowUpRight size={14}/></button>
            </div>
            <div className="floating-note"><Sparkles size={17}/><span>Curious mind.<br/><b>Consistent learner.</b></span></div>
            <div className="visual-index">PORTFOLIO / 2026—27</div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading"><p className="eyebrow">A LITTLE ABOUT ME</p><h2>Learning today.<br/><em>Building for tomorrow.</em></h2></div>
          <div className="about-content"><p>I’m pursuing my Bachelor of Engineering in Computer Science at Tontadaraya College of Engineering, Gadag. I’m interested in Python, Data Science, web development, and AI-powered solutions. I value consistency, adaptability, teamwork, and learning by building real projects.</p>
            <div className="mini-stats"><div><strong>2027</strong><span>Expected graduation</span></div><div><strong>4+</strong><span>Academic projects</span></div><div><strong>Always</strong><span>Learning mindset</span></div></div>
          </div>
        </section>

        <section className="section education" id="education">
          <div className="section-heading"><p className="eyebrow">MY JOURNEY</p><h2>Education</h2></div>
          <div className="timeline">
            <article><div className="timeline-icon"><GraduationCap/></div><div><span className="date">2023 — 2027 · EXPECTED</span><h3>Bachelor of Engineering — Computer Science</h3><p>Tontadaraya College of Engineering, Gadag</p><span className="pill">7th Semester</span></div></article>
            <article><div className="timeline-icon"><GraduationCap/></div><div><span className="date">Pre-university</span><h3>PUC — Science</h3><p>Swami Vivekanand PU College, Bilagi</p><span className="pill">91.1%</span></div></article>
            <article><div className="timeline-icon"><GraduationCap/></div><div><span className="date">Secondary Education</span><h3>SSLC</h3><p>Swami Vivekanand PU College, Bilagi</p><span className="pill">74%</span></div></article>
          </div>
        </section>

        <section className="section skills" id="skills">
          <div className="section-heading"><p className="eyebrow">TOOLS IN MY TOOLKIT</p><h2>Skills & technologies</h2></div>
          <div className="skill-grid">{skillGroups.map(group=><div className="skill-card" key={group.label}><Code2/><h3>{group.label}</h3><div className="tags">{group.skills.map(s=><span key={s}>{s}</span>)}</div></div>)}</div>
        </section>

        <section className="section projects" id="projects">
          <div className="section-heading project-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Projects with a purpose.</h2></div><p>Academic builds where I explore ideas, learn new tools, and solve practical problems.</p></div>
          <div className="project-grid">{projects.map((p,i)=><article className="project-card" key={p.title}>
            <div className={"project-art art-"+i}><span>0{i+1}</span><div className="art-symbol">{i===0?"◉":i===1?"♻":i===2?"▤":"✓"}</div><small>{p.type}</small></div>
            <div className="project-info"><p className="eyebrow">{p.type}</p><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.tech.slice(0,5).map(t=><span key={t}>{t}</span>)}</div><button className="text-button" onClick={()=>setSelected(p)}>View project details <ArrowUpRight size={16}/></button></div>
          </article>)}</div>
        </section>

        <section className="section experience" id="experience">
          <div className="section-heading"><p className="eyebrow">GROWING THROUGH EXPERIENCE</p><h2>Internships & learning</h2></div>
          <div className="experience-grid">
            <article><BriefcaseBusiness/><span className="date">DATA SCIENCE</span><h3>Data Science Intern</h3><p>Data Science with Python · iStudio</p><p className="small">Worked with Python for data cleaning and preparation, practiced data visualization, and gained exposure to basic machine learning concepts and workflows.</p></article>
            <article><BriefcaseBusiness/><span className="date">PYTHON DEVELOPMENT</span><h3>Python Intern</h3><p>Python Programming · Codec Technology</p><p className="small">Practiced Python programming concepts and problem-solving, strengthening foundational programming skills through internship tasks.</p></article>
          </div>
          <p className="note">Update internship descriptions with your exact responsibilities before publishing.</p>
        </section>

        <section className="contact section" id="contact"><p className="eyebrow">LET'S CONNECT</p><h2>Good ideas start<br/><em>with a conversation.</em></h2><p>Interested in opportunities, collaboration, or learning together? Feel free to reach out.</p>
          <div className="contact-actions"><a className="button dark" href="mailto:vishalumk10.25@gmail.com"><Mail size={17}/> Email me <ArrowUpRight size={17}/></a><a className="button light" href="https://github.com/Vishalakshi123-mk" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a></div>
        </section>
      </main>
      <footer><span>© 2026 Vishalakshi Kalaburgi</span><span>Designed with curiosity & care <span className="footer-star">✳</span></span><a href="#home">Back to top ↑</a></footer>

      {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X/></button><p className="eyebrow">{selected.type}</p><h2>{selected.title}</h2><p>{selected.details}</p><h3>Technologies</h3><div className="tags">{selected.tech.map(t=><span key={t}>{t}</span>)}</div><a className="button dark modal-link" href={selected.github} target="_blank" rel="noreferrer">View GitHub <Github size={16}/></a><small>Replace this GitHub link with the specific repository URL when available.</small></div></div>}
      {photoOpen && <div className="modal-backdrop photo-backdrop" onClick={()=>setPhotoOpen(false)}><button className="modal-close" onClick={()=>setPhotoOpen(false)}><X/></button><img src="/assets/profile.jpg" alt="Vishalakshi profile enlarged" onError={e=>e.currentTarget.alt="Add profile.jpg in public/assets to display your photo"}/></div>}
    </div>
  );
}
createRoot(document.getElementById("root")).render(<App/>);
