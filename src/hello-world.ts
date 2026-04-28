import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'

const STACK = ['Lit 3', 'Web Components', 'TypeScript', 'Vite', 'GitHub Pages']

@customElement('hello-world')
export class HelloWorld extends LitElement {
  static styles = css`
    :host {
      display: flex;
      width: 100%;
      height: 100%;
      align-items: center;
      justify-content: center;
      position: relative;
      overflow: hidden;
    }

    /* ── Ambient gradient orbs ── */
    .orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.55;
      pointer-events: none;
    }

    .orb--1 {
      width: 520px;
      height: 520px;
      background: radial-gradient(circle, #7c3aed 0%, transparent 70%);
      top: -120px;
      left: -140px;
      animation: orb-drift-1 14s ease-in-out infinite;
    }

    .orb--2 {
      width: 480px;
      height: 480px;
      background: radial-gradient(circle, #0ea5e9 0%, transparent 70%);
      bottom: -100px;
      right: -120px;
      animation: orb-drift-2 18s ease-in-out infinite;
    }

    .orb--3 {
      width: 360px;
      height: 360px;
      background: radial-gradient(circle, #ec4899 0%, transparent 70%);
      top: 50%;
      left: 55%;
      animation: orb-drift-3 11s ease-in-out infinite;
    }

    @keyframes orb-drift-1 {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33%       { transform: translate(60px, -80px) scale(1.1); }
      66%       { transform: translate(-40px, 40px) scale(0.95); }
    }

    @keyframes orb-drift-2 {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33%       { transform: translate(-70px, 50px) scale(1.05); }
      66%       { transform: translate(50px, -30px) scale(1.1); }
    }

    @keyframes orb-drift-3 {
      0%, 100% { transform: translate(0, 0) scale(1); }
      50%       { transform: translate(40px, 60px) scale(0.9); }
    }

    /* ── Glass card ── */
    .card {
      position: relative;
      z-index: 10;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 24px;
      padding: 56px 64px;
      max-width: 560px;
      width: calc(100% - 48px);
      text-align: center;
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      box-shadow:
        0 8px 32px rgba(0, 0, 0, 0.4),
        inset 0 1px 0 rgba(255, 255, 255, 0.12);
      animation: card-enter 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
    }

    @keyframes card-enter {
      from {
        opacity: 0;
        transform: translateY(28px) scale(0.97);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    /* ── Badge ── */
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: rgba(167, 139, 250, 0.9);
      background: rgba(124, 58, 237, 0.15);
      border: 1px solid rgba(124, 58, 237, 0.3);
      border-radius: 999px;
      padding: 4px 14px;
      margin-bottom: 28px;
      animation: badge-pulse 2.8s ease-in-out infinite;
    }

    .badge-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #a78bfa;
    }

    @keyframes badge-pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(124, 58, 237, 0.4); }
      50%       { box-shadow: 0 0 0 8px rgba(124, 58, 237, 0); }
    }

    /* ── Headline ── */
    .headline {
      font-size: clamp(2.4rem, 6vw, 3.6rem);
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -0.03em;
      background: linear-gradient(
        135deg,
        #f8fafc 0%,
        #a78bfa 40%,
        #38bdf8 70%,
        #f8fafc 100%
      );
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 5s linear infinite;
      margin-bottom: 16px;
    }

    @keyframes shimmer {
      0%   { background-position: -200% center; }
      100% { background-position:  200% center; }
    }

    /* ── Sub-text ── */
    .subtext {
      font-size: 1.05rem;
      color: rgba(248, 250, 252, 0.6);
      line-height: 1.6;
      margin-bottom: 36px;
    }

    .subtext strong {
      color: rgba(248, 250, 252, 0.9);
      font-weight: 600;
    }

    /* ── Stack pills ── */
    .stack {
      display: flex;
      gap: 10px;
      justify-content: center;
      flex-wrap: wrap;
      list-style: none;
      margin-bottom: 40px;
      padding: 0;
    }

    .pill {
      font-size: 0.8rem;
      font-weight: 500;
      padding: 5px 14px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: rgba(248, 250, 252, 0.75);
      letter-spacing: 0.02em;
      transition: background 0.2s, color 0.2s;
    }

    .pill:hover {
      background: rgba(255, 255, 255, 0.13);
      color: #f8fafc;
    }

    /* ── CTA link ── */
    .cta {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.9rem;
      font-weight: 600;
      color: #f8fafc;
      background: linear-gradient(135deg, #7c3aed, #0ea5e9);
      border-radius: 12px;
      padding: 12px 28px;
      text-decoration: none;
      transition: opacity 0.2s, transform 0.2s;
      box-shadow: 0 4px 20px rgba(124, 58, 237, 0.35);
    }

    .cta:hover {
      opacity: 0.88;
      transform: translateY(-2px);
    }

    .cta-arrow {
      font-size: 1rem;
      transition: transform 0.2s;
    }

    .cta:hover .cta-arrow {
      transform: translateX(3px);
    }

    /* ── Footer hint ── */
    .footer-hint {
      margin-top: 32px;
      font-size: 0.75rem;
      color: rgba(248, 250, 252, 0.3);
      letter-spacing: 0.03em;
    }
  `

  render() {
    return html`
      <div class="orb orb--1" aria-hidden="true"></div>
      <div class="orb orb--2" aria-hidden="true"></div>
      <div class="orb orb--3" aria-hidden="true"></div>

      <main class="card">
        <div class="badge">
          <span class="badge-dot" aria-hidden="true"></span>
          Live on GitHub Pages
        </div>

        <h1 class="headline">Hello, World.</h1>

        <p class="subtext">
          A <strong>state-of-the-art</strong> starting point — built with
          native Web Components and deployed automatically on every push.
        </p>

        <ul class="stack" aria-label="Tech stack">
          ${STACK.map((tech) => html`<li class="pill">${tech}</li>`)}
        </ul>

        <a
          class="cta"
          href="https://github.com/axelengstrom/cl"
          target="_blank"
          rel="noopener noreferrer"
        >
          View source
          <span class="cta-arrow" aria-hidden="true">→</span>
        </a>

        <p class="footer-hint">
          Deployed via GitHub Actions · ${new Date().getFullYear()}
        </p>
      </main>
    `
  }
}
