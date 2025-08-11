import './App.css';
import { useState, useEffect, useRef } from 'react';
import profile from './assets/profile.jpg';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

function App() {
  const skills = [
    { name: "HTML & CSS", level: "90%" },
    { name: "JavaScript", level: "85%" },
    { name: "ReactJS", level: "80%" },
    { name: "Git & GitHub", level: "75%" }
  ];

  const [animate, setAnimate] = useState(false);
  const skillsRef = useRef(null);
  const portfolioRef = useRef(null); // untuk PDF

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setAnimate(true);
        }
      },
      { threshold: 0.3 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => {
      if (skillsRef.current) {
        observer.unobserve(skillsRef.current);
      }
    };
  }, []);

  const downloadPDF = () => {
    const input = portfolioRef.current;
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('portfolio.pdf');
    });
  };

  return (
    <div className="app" ref={portfolioRef}>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">🌐 Portfolio</div>
        <ul className="nav-links">
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Profile Section */}
      <div className="profile">
        <img src={profile} alt="Profile" className="profile-photo" />
        <div className="profile-text">
          <h1>Anang Makruf</h1>
          <p>Frontend Developer | React Enthusiast</p>
          <button onClick={downloadPDF} className="btn">Donload.PDF</button>
        </div>
      </div>

      {/* Projects Section */}
      <section className="projects" id="projects">
        <h2>Projects</h2>
        <div className="project-grid">
          <div className="project-card">
            <h3>E-Commerce Website</h3>
            <p>
              Platform toko online dengan fitur keranjang belanja, filter produk, dan pembayaran online.
              Dibangun menggunakan <strong>ReactJS</strong> dan <strong>API backend</strong>.
            </p>
            <div className="project-links">
              <a href="https://github.com/aeonxz11/ecommerce" target="_blank" rel="noreferrer" className="btn-link">💻 GitHub</a>
              <a href="https://demo-ecommerce.com" target="_blank" rel="noreferrer" className="btn-link">🌐 View Demo</a>
            </div>
          </div>

          <div className="project-card">
            <h3>Personal Blog</h3>
            <p>
              Blog pribadi dengan sistem kategori, pencarian artikel, dan tampilan responsif
              untuk mobile. Menggunakan <strong>Markdown</strong> untuk penulisan konten.
            </p>
            <div className="project-links">
              <a href="https://github.com/aeonxz11/personal-blog" target="_blank" rel="noreferrer" className="btn-link">💻 GitHub</a>
              <a href="https://demo-blog.com" target="_blank" rel="noreferrer" className="btn-link">🌐 View Demo</a>
            </div>
          </div>

          <div className="project-card">
            <h3>Weather App</h3>
            <p>
              Aplikasi ramalan cuaca real-time menggunakan API <strong>OpenWeather</strong>,
              menampilkan kondisi cuaca, suhu, dan prediksi 5 hari ke depan.
            </p>
            <div className="project-links">
              <a href="https://github.com/aeonxz11/weather-app" target="_blank" rel="noreferrer" className="btn-link">💻 GitHub</a>
              <a href="https://demo-weather.com" target="_blank" rel="noreferrer" className="btn-link">🌐 View Demo</a>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills" id="skills" ref={skillsRef}>
        <h2 className={animate ? "fade-in" : ""}>Skills</h2>
        {skills.map((skill, index) => (
          <div
            key={index}
            className={`skill-item ${animate ? "fade-in-left" : ""}`}
            style={{ animationDelay: `${index * 0.3}s` }}
          >
            <span>{skill.name}</span>
            <div className="skill-bar">
              <span
                className="skill-bar-fill"
                style={{
                  "--width": animate ? skill.level : "0%",
                  transitionDelay: `${index * 0.3}s`
                }}
              ></span>
            </div>
          </div>
        ))}
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2>Contact</h2>
        <p>Ingin bekerja sama? Hubungi saya melalui:</p>
        <div className="contact-links">
          <a href="mailto:anangeterprice@gmail.com">📧 Email</a>
          <a href="https://github.com/aeonxz11" target="_blank" rel="noreferrer">💻 GitHub</a>
          <a href="https://linkedin.com/in/username" target="_blank" rel="noreferrer">🔗 LinkedIn</a>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer">
        <p>© 2025 Anang Makruf | Contact: <a href="mailto:anangeterprice@gmail.com">anangeterprice@gmail.com</a></p>
      </footer>
    </div>
  );
}

export default App;
