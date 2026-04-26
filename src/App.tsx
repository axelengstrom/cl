import './App.css'

const STACK = ['React 19', 'TypeScript', 'Vite', 'GitHub Pages']

export default function App() {
  return (
    <div className="scene">
      <div className="orb orb--1" aria-hidden="true" />
      <div className="orb orb--2" aria-hidden="true" />
      <div className="orb orb--3" aria-hidden="true" />

      <main className="card">
        <div className="badge">
          <span className="badge-dot" aria-hidden="true" />
          Live on GitHub Pages
        </div>

        <h1 className="headline">Hello, World.</h1>

        <p className="subtext">
          A <strong>state-of-the-art</strong> starting point — built with a
          modern React stack and deployed automatically on every push.
        </p>

        <ul className="stack" aria-label="Tech stack">
          {STACK.map((tech) => (
            <li key={tech} className="pill">
              {tech}
            </li>
          ))}
        </ul>

        <a
          className="cta"
          href="https://github.com/axelengstrom/cl"
          target="_blank"
          rel="noopener noreferrer"
        >
          View source
          <span className="cta-arrow" aria-hidden="true">→</span>
        </a>

        <p className="footer-hint">
          Deployed via GitHub Actions · {new Date().getFullYear()}
        </p>
      </main>
    </div>
  )
}
