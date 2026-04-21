import { useEffect, useState, useRef } from 'react'
import './App.css'
import './index.css'

/* ───── DATA ───── */
const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

const SKILLS = {
  'CMS Platforms': [
    { icon: '🔵', name: 'WordPress' },
    { icon: '⬛', name: 'Webflow' },
    { icon: '⬜', name: 'Squarespace' },
    { icon: '🟢', name: 'Shopify' },
  ],
  'Frontend': [
    { icon: '🟧', name: 'HTML5' },
    { icon: '🔷', name: 'CSS3' },
    { icon: '🟨', name: 'JavaScript' },
    { icon: '⚛️', name: 'React' },
    { icon: '🅱️', name: 'Bootstrap' },
    { icon: '🌬️', name: 'Tailwind CSS' },
  ],
  'Backend & Tools': [
    { icon: '🟩', name: 'Node.js' },
    { icon: '🚂', name: 'Express.js' },
    { icon: '🍃', name: 'MongoDB' },
    { icon: '🐙', name: 'Git & GitHub' },
    { icon: '🐳', name: 'Docker' },
    { icon: '🎨', name: 'Figma' },
  ],
}

const PROJECTS = [
  {
    icon: '🛒',
    title: 'E-Commerce Shopify Store',
    desc: 'A fully customized Shopify storefront with a custom Liquid theme, optimized checkout flow, and product filtering. Integrated with payment gateways and inventory management.',
    tags: ['Shopify', 'Liquid', 'CSS', 'JavaScript'],
    github: 'https://github.com/nahidsoft',
    live: null,
  },
  {
    icon: '📝',
    title: 'WordPress Business Website',
    desc: 'Developed a multi-page WordPress site for a local business with custom blocks, Elementor Pro, advanced SEO optimization, and WooCommerce integration.',
    tags: ['WordPress', 'PHP', 'Elementor', 'WooCommerce'],
    github: 'https://github.com/nahidsoft',
    live: null,
  },
  {
    icon: '🌊',
    title: 'Webflow Portfolio Site',
    desc: 'Designed and developed an animated portfolio for a creative agency using Webflow\'s CMS. Features smooth scroll animations, custom interactions, and a fully responsive layout.',
    tags: ['Webflow', 'CMS', 'Animation', 'Responsive'],
    github: 'https://github.com/nahidsoft',
    live: null,
  },
  {
    icon: '🏪',
    title: 'Marketing Landing Page',
    desc: 'A high-converting marketing landing page built with clean HTML, CSS and JavaScript. Focused on performance optimization and conversion rate improvement.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    github: 'https://github.com/nahidsoft/Marketing-Landing-Page-M8',
    live: null,
  },
  {
    icon: '🎨',
    title: 'Squarespace Creative Studio',
    desc: 'Squarespace template customization for a photography studio. Custom CSS overrides, gallery layouts, and client booking integration with a premium aesthetic.',
    tags: ['Squarespace', 'CSS', 'JavaScript'],
    github: 'https://github.com/nahidsoft',
    live: null,
  },
  {
    icon: '💼',
    title: 'Developer Portfolio',
    desc: 'Personal portfolio website built with React and MERN stack. Features scroll animations, dark mode, glassmorphism UI, and a functional contact form backed by Node.js.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    github: 'https://github.com/nahidsoft/My-Portfolio',
    live: 'https://my-portfolio-rosy-zeta-16.vercel.app/',
  },
]

/* ───── PARTICLE CANVAS ───── */
function ParticleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() { this.reset() }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 1.5 + 0.5
        this.vx = (Math.random() - 0.5) * 0.4
        this.vy = (Math.random() - 0.5) * 0.4
        this.alpha = Math.random() * 0.5 + 0.1
      }
      update() {
        this.x += this.vx
        this.y += this.vy
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset()
      }
      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,212,255,${this.alpha})`
        ctx.fill()
      }
    }

    for (let i = 0; i < 120; i++) particles.push(new Particle())

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })
      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 100) {
            ctx.beginPath()
            ctx.strokeStyle = `rgba(0,212,255,${0.08 * (1 - dist / 100)})`
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} id="particle-canvas" />
}

/* ───── NAV ───── */
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('about')

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) }),
      { threshold: 0.4 }
    )
    sections.forEach(s => obs.observe(s))
    return () => obs.disconnect()
  }, [])

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <nav>
      <div className="container nav-inner">
        <div className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Nahid.dev
        </div>
        <ul className="nav-links">
          {NAV_LINKS.map(l => (
            <li key={l.label}>
              <a href={l.href} className={active === l.href.slice(1) ? 'active' : ''}
                onClick={e => { e.preventDefault(); scrollTo(l.href) }}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="/Frontend Web Developer -cv.pdf" download className="nav-resume" style={{ textDecoration: 'none' }}>
          📄 Resume
        </a>
        <button className="hamburger" onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {NAV_LINKS.map(l => (
          <a key={l.label} href={l.href} onClick={e => { e.preventDefault(); scrollTo(l.href) }}>{l.label}</a>
        ))}
        <a href="/Frontend Web Developer -cv.pdf" download style={{ color: 'var(--accent)' }}>📄 Download Resume</a>
      </div>
    </nav>
  )
}

/* ───── HERO ───── */
function Hero() {
  const [typed, setTyped] = useState('')
  const roles = ['CMS Developer', 'WordPress Expert', 'Webflow Designer', 'Shopify Builder', 'Frontend Developer']
  const roleRef = useRef(0)
  const charRef = useRef(0)
  const deletingRef = useRef(false)

  useEffect(() => {
    let timeout
    const type = () => {
      const current = roles[roleRef.current]
      if (!deletingRef.current) {
        setTyped(current.slice(0, charRef.current + 1))
        charRef.current++
        if (charRef.current === current.length) {
          deletingRef.current = true
          timeout = setTimeout(type, 2000)
          return
        }
      } else {
        setTyped(current.slice(0, charRef.current - 1))
        charRef.current--
        if (charRef.current === 0) {
          deletingRef.current = false
          roleRef.current = (roleRef.current + 1) % roles.length
        }
      }
      timeout = setTimeout(type, deletingRef.current ? 60 : 100)
    }
    timeout = setTimeout(type, 500)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <section id="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-tag reveal">
              <span>●</span> Available for freelance & full-time
            </div>
            <h1 className="hero-name reveal">
              Hi, I'm<br />
              <span style={{ background: 'var(--gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Nahid Hasan
              </span>
            </h1>
            <div className="hero-role reveal" style={{ minHeight: '2.2rem' }}>
              {typed}<span style={{ borderRight: '2px solid var(--accent)', animation: 'blink 1s infinite', marginLeft: 2 }}>&nbsp;</span>
            </div>
            <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
            <p className="hero-desc reveal">
              I build <strong>high-performance websites</strong> using WordPress, Webflow, Squarespace and Shopify — turning designs into polished digital experiences. BSc in CSE from Dhaka International University.
            </p>
            <div className="hero-btns reveal">
              <button className="btn-primary" onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}>
                🚀 View My Work
              </button>
              <button className="btn-outline" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                💬 Get In Touch
              </button>
            </div>
            <div className="hero-socials reveal">
              <a href="https://github.com/nahidsoft" target="_blank" rel="noreferrer" className="hero-social-link">
                ⌨ GitHub
              </a>
              <a href="https://www.linkedin.com/in/nahid-hasan-75a559285/" target="_blank" rel="noreferrer" className="hero-social-link">
                💼 LinkedIn
              </a>
              <a href="mailto:hnhasan0027@gmail.com" className="hero-social-link">
                📧 Email
              </a>
            </div>
          </div>
          <div className="hero-avatar-wrap reveal">
            <div className="avatar-ring">
              <div className="avatar-inner">👨‍💻</div>
            </div>
            <div className="avatar-badge">🟢 Open to Work</div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───── ABOUT ───── */
function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text reveal-left">
            <span className="section-tag">// about me</span>
            <h2 className="section-title">Who I Am</h2>
            <p>
              I'm a passionate <strong>CMS Developer & Frontend Web Developer</strong> from Dhaka, Bangladesh with a BSc in Computer Science & Engineering from Dhaka International University.
            </p>
            <p>
              I specialize in building beautiful, high-performing websites on platforms like WordPress, Webflow, Squarespace, and Shopify. I combine clean code with great design to deliver real results for clients.
            </p>
            <p>
              My approach focuses on responsive design, performance optimization, and seamless user experiences. Whether it's a custom theme or a fully managed e-commerce store, I'm dedicated to excellence.
            </p>
            <div className="about-stats">
              <div className="stat-card reveal">
                <div className="stat-num">1+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-card reveal">
                <div className="stat-num">14+</div>
                <div className="stat-label">Projects Done</div>
              </div>
              <div className="stat-card reveal">
                <div className="stat-num">100%</div>
                <div className="stat-label">Client Satisfaction</div>
              </div>
            </div>
          </div>
          <div className="about-info reveal">
            {[
              { icon: '👤', label: 'Name', value: 'Nahid Hasan Naim' },
              { icon: '📧', label: 'Email', value: 'hnhasan0027@gmail.com' },
              { icon: '📱', label: 'Phone', value: '01823240027' },
              { icon: '📍', label: 'Location', value: 'Uttar Badda, Dhaka, Bangladesh' },
              { icon: '🎓', label: 'Degree', value: 'BSc in CSE' },
              { icon: '🏫', label: 'University', value: 'Dhaka International University' },
              { icon: '🌐', label: 'Remote', value: 'Available Worldwide' },
              { icon: '💼', label: 'Status', value: 'Open to Opportunities' },
            ].map((r, i) => (
              <div className="info-row" key={i} style={{ transitionDelay: `${i * 0.06}s` }}>
                <span style={{ fontSize: '1.2rem' }}>{r.icon}</span>
                <span className="info-label">{r.label}</span>
                <span className="info-value">{r.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───── SKILLS ───── */
function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <span className="section-tag reveal">// what I work with</span>
        <h2 className="section-title reveal">Technical Skills</h2>
        <p className="section-sub reveal">Technologies and platforms I use to build powerful, scalable websites.</p>
        <div className="skills-categories">
          {Object.entries(SKILLS).map(([cat, skills], ci) => (
            <div key={cat} className="reveal" style={{ transitionDelay: `${ci * 0.15}s` }}>
              <div className="skill-category-title">▶ {cat}</div>
              <div className="skills-grid">
                {skills.map((s, si) => (
                  <div className="skill-chip" key={s.name} style={{ transitionDelay: `${si * 0.06}s` }}>
                    <span className="skill-icon">{s.icon}</span>
                    {s.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───── PROJECTS ───── */
function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <span className="section-tag reveal">// what I've built</span>
        <h2 className="section-title reveal">Featured Projects</h2>
        <p className="section-sub reveal">A selection of projects showcasing my CMS, frontend, and full-stack development skills.</p>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <div className="project-card reveal" key={p.title} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="project-top">
                <div className="project-icon-wrap">{p.icon}</div>
                <div className="project-links">
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="project-link">⌨ Code</a>
                  )}
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="project-link">🚀 Live</a>
                  )}
                </div>
              </div>
              <div className="project-body">
                <div className="project-title">{p.title}</div>
                <div className="project-desc">{p.desc}</div>
                <div className="project-tags">
                  {p.tags.map(t => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2.5rem' }} className="reveal">
          <a href="https://github.com/nahidsoft" target="_blank" rel="noreferrer" className="btn-outline" style={{ display: 'inline-block' }}>
            ⌨ View More on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}

/* ───── EDUCATION ───── */
function Education() {
  return (
    <section id="education">
      <div className="container">
        <span className="section-tag reveal">// my background</span>
        <h2 className="section-title reveal">Education</h2>
        <p className="section-sub reveal">Academic foundation that drives my approach to development.</p>
        <div className="edu-card reveal">
          <div className="edu-icon">🎓</div>
          <div>
            <div className="edu-degree">BSc in Computer Science & Engineering</div>
            <div className="edu-school">Dhaka International University</div>
            <div className="edu-date">📍 Dhaka, Bangladesh</div>
            <div className="edu-desc">
              Studied core computer science fundamentals including algorithms, data structures, web development, software engineering, and database systems. This technical foundation enables me to write clean, efficient, and scalable code beyond just CMS configuration.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───── CONTACT ───── */
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else { setStatus('error') }
    } catch { setStatus('error') }
    setTimeout(() => setStatus(null), 4000)
  }

  return (
    <section id="contact">
      <div className="container">
        <span className="section-tag reveal">// let's connect</span>
        <h2 className="section-title reveal">Get In Touch</h2>
        <p className="section-sub reveal">Have a project in mind or want to collaborate? My inbox is always open.</p>
        <div className="contact-grid">
          <div className="contact-info reveal-left">
            {[
              { icon: '📧', label: 'Email', value: 'hnhasan0027@gmail.com', href: 'mailto:hnhasan0027@gmail.com' },
              { icon: '📱', label: 'Phone', value: '01823240027', href: 'tel:01823240027' },
              { icon: '💼', label: 'LinkedIn', value: 'nahid-hasan-75a559285', href: 'https://www.linkedin.com/in/nahid-hasan-75a559285/' },
              { icon: '⌨', label: 'GitHub', value: 'github.com/nahidsoft', href: 'https://github.com/nahidsoft' },
              { icon: '📍', label: 'Location', value: 'Uttar Badda, Dhaka, Bangladesh', href: null },
            ].map((c, i) => (
              <div className="contact-card" key={i} style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="contact-card-icon">{c.icon}</div>
                <div>
                  <div className="contact-card-label">{c.label}</div>
                  {c.href
                    ? <a href={c.href} target="_blank" rel="noreferrer" className="contact-card-value" style={{ color: 'var(--text)' }}>{c.value}</a>
                    : <div className="contact-card-value">{c.value}</div>
                  }
                </div>
              </div>
            ))}
          </div>

          <form className="contact-form reveal" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input className="form-input" type="text" name="name" value={form.name} onChange={handleChange} required placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" name="email" value={form.email} onChange={handleChange} required placeholder="john@example.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-textarea" name="message" value={form.message} onChange={handleChange} required placeholder="Tell me about your project..." />
            </div>
            <button type="submit" className="btn-primary form-submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'Sending...' : '✉️ Send Message'}
            </button>
            {status === 'success' && <p style={{ color: 'var(--accent3)', textAlign: 'center', fontSize: '0.9rem' }}>✅ Message sent successfully!</p>}
            {status === 'error' && <p style={{ color: '#f87171', textAlign: 'center', fontSize: '0.9rem' }}>❌ Failed to send. Please email me directly.</p>}
          </form>
        </div>
      </div>
    </section>
  )
}

/* ───── FOOTER ───── */
function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="foot-logo">Nahid.dev</div>
        <p style={{ marginBottom: '0.3rem' }}>
          CMS Developer · WordPress · Webflow · Squarespace · Shopify
        </p>
        <p style={{ fontSize: '0.8rem' }}>
          © {new Date().getFullYear()} Nahid Hasan Naim. Built with React + Node.js ❤️
        </p>
      </div>
    </footer>
  )
}

/* ───── APP ROOT ───── */
export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          observer.unobserve(e.target)
        }
      }),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal, .reveal-left').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <ParticleCanvas />
      <div className="main-wrap">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
