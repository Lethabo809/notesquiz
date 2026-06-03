import { useEffect, useRef, useState } from "react";

export default function LandingPage({ onGetStarted }: { onGetStarted?: () => void }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);
  const howRef = useRef<HTMLElement>(null);
  const featuresRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  function scrollTo(ref: React.RefObject<HTMLElement | null>) {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div style={{
      background: "#080808",
      color: "#f0ede6",
      fontFamily: "'Space Grotesk', sans-serif",
      minHeight: "100vh",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Bebas+Neue&family=Space+Mono&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .glow-cursor {
          position: fixed;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,255,180,0.06) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
          transform: translate(-50%, -50%);
          transition: left 0.1s, top 0.1s;
        }

        .nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 60px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          background: rgba(8,8,8,0.8);
          backdrop-filter: blur(12px);
        }

        .nav-logo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 26px;
          letter-spacing: 2px;
          color: #f0ede6;
        }

        .nav-logo span { color: #00ffb4; }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .nav-link {
          background: transparent;
          color: rgba(240,237,230,0.85);
          border: none;
          padding: 8px 16px;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 500;
          font-size: 13px;
          letter-spacing: 0.3px;
          cursor: pointer;
          transition: all 0.2s;
          border-radius: 4px;
        }

        .nav-link:hover {
          color: #f0ede6;
          background: rgba(255,255,255,0.08);
        }

        .nav-cta {
          background: #00ffb4;
          color: #080808;
          border: none;
          padding: 10px 24px;
          border-radius: 4px;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: 13px;
          letter-spacing: 0.5px;
          cursor: pointer;
          transition: all 0.2s;
          text-transform: uppercase;
        }

        .nav-cta:hover { background: #00e6a0; transform: translateY(-1px); }

        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 120px 40px 80px;
          position: relative;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(0,255,180,0.08);
          border: 1px solid rgba(0,255,180,0.2);
          border-radius: 100px;
          padding: 6px 16px;
          font-size: 12px;
          font-weight: 500;
          color: #00ffb4;
          letter-spacing: 1px;
          text-transform: uppercase;
          margin-bottom: 40px;
          animation: fadeInUp 0.6s ease forwards;
        }

        .hero-badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #00ffb4;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .hero-question {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(48px, 8vw, 100px);
          line-height: 0.95;
          letter-spacing: 2px;
          color: #f0ede6;
          margin-bottom: 16px;
          animation: fadeInUp 0.7s 0.1s ease both;
        }

        .hero-question .accent { color: #00ffb4; }

        .hero-sub {
          font-size: clamp(16px, 2.5vw, 22px);
          color: rgba(240,237,230,0.55);
          max-width: 620px;
          line-height: 1.6;
          margin-bottom: 48px;
          font-weight: 300;
          animation: fadeInUp 0.7s 0.2s ease both;
        }

        .hero-sub strong {
          color: rgba(240,237,230,0.9);
          font-weight: 500;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          gap: 16px;
          animation: fadeInUp 0.7s 0.3s ease both;
        }

        .btn-primary {
          background: #00ffb4;
          color: #080808;
          border: none;
          padding: 18px 40px;
          border-radius: 6px;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 700;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.2s;
          letter-spacing: 0.3px;
        }

        .btn-primary:hover {
          background: #00e6a0;
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(0,255,180,0.25);
        }

        .btn-secondary {
          background: transparent;
          color: rgba(240,237,230,0.6);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 18px 32px;
          border-radius: 6px;
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 500;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-secondary:hover {
          border-color: rgba(255,255,255,0.3);
          color: #f0ede6;
        }

        .motto-strip {
          margin-top: 80px;
          display: flex;
          align-items: center;
          gap: 32px;
          animation: fadeInUp 0.7s 0.4s ease both;
        }

        .motto-word {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 18px;
          letter-spacing: 3px;
          color: rgba(240,237,230,0.25);
        }

        .motto-dot {
          width: 4px; height: 4px;
          border-radius: 50%;
          background: #00ffb4;
          opacity: 0.5;
        }

        .motto-word.highlight { color: #00ffb4; opacity: 1; }

        .scroll-indicator {
          position: absolute;
          bottom: 40px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: rgba(240,237,230,0.3);
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          animation: fadeIn 1s 1s ease both;
        }

        .scroll-line {
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, rgba(0,255,180,0.5), transparent);
          animation: scrollLine 2s infinite;
        }

        @keyframes scrollLine {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }

        .how-section {
          padding: 120px 60px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .section-label {
          font-family: 'Space Mono', monospace;
          font-size: 11px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #00ffb4;
          margin-bottom: 20px;
        }

        .section-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(40px, 6vw, 72px);
          letter-spacing: 2px;
          line-height: 1;
          color: #f0ede6;
          margin-bottom: 64px;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
        }

        .step-card {
          background: #0f0f0f;
          border: 1px solid rgba(255,255,255,0.05);
          padding: 48px 36px;
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s;
        }

        .step-card:hover { border-color: rgba(0,255,180,0.2); }

        .step-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: #00ffb4;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
        }

        .step-card:hover::before { transform: scaleX(1); }

        .step-number {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 80px;
          color: rgba(255,255,255,0.04);
          line-height: 1;
          margin-bottom: 24px;
          user-select: none;
        }

        .step-icon {
          font-size: 32px;
          margin-bottom: 20px;
        }

        .step-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 20px;
          font-weight: 700;
          color: #f0ede6;
          margin-bottom: 12px;
        }

        .step-desc {
          font-size: 14px;
          color: rgba(240,237,230,0.45);
          line-height: 1.7;
        }

        .features-section {
          padding: 80px 60px 120px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-top: 64px;
        }

        .feature-card {
          background: #0f0f0f;
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 2px;
          padding: 36px;
          transition: all 0.3s;
        }

        .feature-card:hover {
          background: #141414;
          border-color: rgba(0,255,180,0.15);
        }

        .feature-card.wide {
          grid-column: span 2;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
        }

        .feature-icon-wrap {
          width: 48px; height: 48px;
          border-radius: 8px;
          background: rgba(0,255,180,0.08);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 20px;
          font-size: 22px;
        }

        .feature-title {
          font-size: 17px;
          font-weight: 700;
          color: #f0ede6;
          margin-bottom: 10px;
        }

        .feature-desc {
          font-size: 13px;
          color: rgba(240,237,230,0.4);
          line-height: 1.7;
        }

        .cta-section {
          padding: 100px 60px;
          text-align: center;
          border-top: 1px solid rgba(255,255,255,0.05);
          position: relative;
          overflow: hidden;
        }

        .cta-glow {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 600px; height: 300px;
          background: radial-gradient(ellipse, rgba(0,255,180,0.06) 0%, transparent 70%);
          pointer-events: none;
        }

        .cta-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(48px, 7vw, 88px);
          letter-spacing: 2px;
          line-height: 1;
          color: #f0ede6;
          margin-bottom: 24px;
          position: relative;
        }

        .cta-title span { color: #00ffb4; }

        .cta-sub {
          font-size: 16px;
          color: rgba(240,237,230,0.4);
          margin-bottom: 48px;
          position: relative;
        }

        .footer {
          padding: 32px 60px;
          border-top: 1px solid rgba(255,255,255,0.05);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .footer-logo {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 20px;
          letter-spacing: 2px;
          color: rgba(240,237,230,0.3);
        }

        .footer-logo span { color: rgba(0,255,180,0.5); }

        .footer-text {
          font-size: 12px;
          color: rgba(240,237,230,0.2);
          font-family: 'Space Mono', monospace;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @media (max-width: 480px) {
          .nav { padding: 16px 24px; }
          .nav-links { display: none; }
          .how-section, .features-section { padding: 80px 24px; }
          .steps-grid { grid-template-columns: 1fr; }
          .features-grid { grid-template-columns: 1fr; }
          .feature-card.wide { flex-direction: column; grid-column: span 1; }
          .footer { flex-direction: column; gap: 12px; text-align: center; }
          .cta-section { padding: 80px 24px; }
        }
      `}</style>

      {/* Cursor glow */}
      <div className="glow-cursor" style={{ left: mousePos.x, top: mousePos.y }} />

      {/* Nav */}
      <nav className="nav">
        <div className="nav-logo">Notes<span>Quiz</span></div>
        <div className="nav-links">
          <button className="nav-link" onClick={() => scrollTo(howRef)}>How it works</button>
          <button className="nav-link" onClick={() => scrollTo(featuresRef)}>Why NotesQuiz</button>
        </div>
        <button className="nav-cta" onClick={onGetStarted}>Get Started — It's Free</button>
      </nav>

      {/* Hero */}
      <section className="hero" ref={heroRef}>
        <div className="hero-badge">
          <div className="hero-badge-dot" />
          AI-Powered Study Tool
        </div>

        <h1 className="hero-question">
          What if I told you<br />
          I can quiz you on<br />
          <span className="accent">whatever you give me?</span>
        </h1>

        <p className="hero-sub">
          We read your notes and quiz you on <strong>all the important details</strong> — so you never miss anything that matters.
        </p>

        <div className="hero-cta-group">
          <button className="btn-primary" onClick={onGetStarted}>
            Get Started — It's Free
          </button>
          <button className="btn-secondary" onClick={() => scrollTo(howRef)}>
            See how it works ↓
          </button>
        </div>

        <div className="motto-strip">
          <span className="motto-word highlight">Paste</span>
          <div className="motto-dot" />
          <span className="motto-word highlight">Quiz</span>
          <div className="motto-dot" />
          <span className="motto-word highlight">Pass</span>
          <div className="motto-dot" />
          <span className="motto-word">Zero Effort</span>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-line" />
          scroll
        </div>
      </section>

      {/* How it works */}
      <section className="how-section" ref={howRef}>
        <p className="section-label">// How it works</p>
        <h2 className="section-title">Three steps.<br />That's it.</h2>

        <div className="steps-grid">
          {[
            {
              n: "01",
              icon: "📋",
              title: "Paste your notes",
              desc: "Copy anything — lecture notes, textbook chapters, articles, PDFs. If you wrote it, we can work with it.",
            },
            {
              n: "02",
              icon: "⚡",
              title: "We build your quiz",
              desc: "Our AI reads every line and pulls out the most important concepts. No important detail gets left behind.",
            },
            {
              n: "03",
              icon: "🎯",
              title: "Quiz yourself & pass",
              desc: "Flip through your quiz, rate what you know, see your score. Retake the ones you got wrong until you ace it.",
            },
          ].map((step) => (
            <div className="step-card" key={step.n}>
              <div className="step-number">{step.n}</div>
              <div className="step-icon">{step.icon}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="features-section" ref={featuresRef}>
        <p className="section-label">// Why NotesQuiz</p>
        <h2 className="section-title">Built for students.<br />Not robots.</h2>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrap">🧠</div>
            <h3 className="feature-title">Nothing gets missed</h3>
            <p className="feature-desc">We scan your entire notes and extract every key concept — not just the obvious ones. You'll be surprised what you forgot was in there.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrap">⚡</div>
            <h3 className="feature-title">Ready in seconds</h3>
            <p className="feature-desc">Paste your notes, hit generate. Your full quiz is ready before you can make a cup of coffee. No setup, no account required.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrap">🔁</div>
            <h3 className="feature-title">Retake what you got wrong</h3>
            <p className="feature-desc">Got 14/20? No stress. Hit "Retake Wrong Ones" and drill exactly the questions you missed until you've got them locked in.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon-wrap">📊</div>
            <h3 className="feature-title">See your score instantly</h3>
            <p className="feature-desc">Every quiz ends with a real score. Know exactly where you stand before the actual exam — not after.</p>
          </div>
          <div className="feature-card wide">
            <div>
              <div className="feature-icon-wrap">🌙</div>
              <h3 className="feature-title">Night owl or early bird, we've got your aesthetic</h3>
              <p className="feature-desc">Switch between dark and light mode — because your study vibe matters too. Pick the theme that fits how you study and make NotesQuiz feel like yours.</p>
            </div>
            <div style={{ fontSize: "80px", opacity: 0.15, userSelect: "none", flexShrink: 0 }}>☀️</div>
          </div>
          <div className="feature-card wide">
            <div>
              <div className="feature-icon-wrap">🎓</div>
              <h3 className="feature-title">Works for any subject</h3>
              <p className="feature-desc">Biology, History, Law, Computer Science, Economics — if your notes are written in human language, NotesQuiz can turn them into a quiz. No templates, no formatting required.</p>
            </div>
            <div style={{ fontSize: "80px", opacity: 0.15, userSelect: "none", flexShrink: 0 }}>📚</div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-section">
        <div className="cta-glow" />
        <h2 className="cta-title">
          Your notes are ready.<br />
          <span>Are you?</span>
        </h2>
        <p className="cta-sub">Stop re-reading. Start knowing.</p>
        <button className="btn-primary" onClick={onGetStarted} style={{ fontSize: "17px", padding: "20px 48px" }}>
          Get Started — It's Free
        </button>
      </section>

      {/* Footer */}
      <footer className="footer">
  <div className="footer-logo">Notes<span>Quiz</span></div>
  <div style={{ textAlign: "center" }}>
    <p className="footer-text">© 2026 NotesQuiz — Built for students who actually want to pass.</p>
    <p className="footer-text" style={{ marginTop: "6px" }}>Lethabo Sekgobela — BSc Computer Science, University of the Witwatersrand</p>
  </div>
  <div style={{ width: "120px" }} />
</footer>
    </div>
  );
}