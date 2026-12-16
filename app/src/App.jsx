import { useEffect, useState } from 'react'
import { links, stack, projects, achievements, certifications } from './data.js'

const count = achievements.reduce((n, g) => n + g.items.length, 0)

function initialTheme() {
  const saved = localStorage.getItem('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function ThemeToggle() {
  const [theme, setTheme] = useState(initialTheme)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button className="theme-toggle" onClick={() => setTheme(next)} aria-label={`Switch to ${next} mode`}>
      {theme === 'dark' ? '☀ Light' : '☾ Dark'}
    </button>
  )
}

function Nav() {
  return (
    <nav>
      <div className="wrap">
        <a className="logo" href="#top">Anusha Garg</a>
        <div className="right">
          <ul>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#achievements">Achievements</a></li>
            <li><a href="#book">Book</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header className="hero" id="top">
      <h1>Anusha<br /><span>Garg</span></h1>
      <div className="tag">Student, developer, researcher and poet.</div>
      <p>
        I build technology for social impact. I founded Annadatri, a platform that connects
        surplus food with NGOs, and I'm currently exploring human-computer interaction.
        IBDP Year 1 at DPS RK Puram, New Delhi.
      </p>
      <div className="chips">{stack.map((s) => <span key={s}>{s}</span>)}</div>

      <div className="exe">
        <div className="bar"><i /><i /><i /> anusha.exe</div>
        <dl>
          <dt>location</dt><dd>New Delhi, India</dd>
          <dt>school</dt><dd>DPS RK Puram · IBDP Year 1 · Student Council</dd>
          <dt>interests</dt><dd>[HCI, Social Impact Tech, Poetry]</dd>
          <dt>highlights</dt><dd>[UN Top 50 Changemaker, Patent, 2 Scopus papers]</dd>
          <dt>resume</dt><dd><a href={links.resume}>Anusha_Garg_Resume.pdf</a></dd>
        </dl>
      </div>
    </header>
  )
}

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="list">
        {projects.map((p) => (
          <div key={p.title}>
            <h3>{p.title}</h3>
            <div className="meta">{p.meta}</div>
            <p>{p.text}</p>
            {p.links.length > 0 && (
              <div className="links">
                {p.links.map(([label, href]) => <a key={href} href={href}>{label} ↗</a>)}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function Achievements() {
  return (
    <section id="achievements">
      <h2>Achievements <small>{count}</small></h2>
      {achievements.map((group) => (
        <div className="year" key={group.year}>
          <div className="year-label">{group.year}</div>
          <div className="list">
            {group.items.map((a) => (
              <div key={a.title}>
                <div className="meta">{a.date} · {a.where} <span className="badge">{a.badge}</span></div>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="year">
        <div className="year-label">Certs</div>
        <ul className="certs">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
      </div>
    </section>
  )
}

function Book() {
  return (
    <section id="book">
      <h2>Book</h2>
      <div className="book">
        <img src="./book-cover.png" alt="Cover of The Slice I Never Shared" />
        <div>
          <h3>The Slice I Never Shared</h3>
          <div className="meta">2025 · poetry</div>
          <p>My debut poetry collection: raw, personal and lyrical. Available on Amazon, Kindle and Google Books.</p>
          <div className="links"><a href={links.amazon}>Order on Amazon ↗</a></div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Say hi</h2>
        <div className="social">
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.github}>GitHub</a>
          <a href={links.instagram}>Instagram</a>
        </div>
        <div className="copy">© 2026 Anusha Garg</div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main className="wrap">
        <Hero />
        <Projects />
        <Achievements />
        <Book />
      </main>
      <Footer />
    </>
  )
}
