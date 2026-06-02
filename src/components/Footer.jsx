export default function Footer() {
  const links = {
    'World': ['Kennedy Space', 'Navy Pier', 'Opera House', 'MSI Chicago', 'Tomorrowland'],
    'Company': ['About', 'Roadmap', 'Press', 'Careers', 'Blog'],
    'Community': ['Discord', 'Twitter', 'Instagram', 'Newsletter', 'Governance'],
  }

  return (
    <footer
  className="footer-responsive"
  style={{
    background: '#060606',
    color: '#fff',
    fontFamily: "'Inter', sans-serif",
    padding: '70px 48px 36px',
    position: 'relative',
    overflow: 'hidden',
    borderTop: '1px solid transparent',
  }}
>
      {/* Top gold border */}
      <div style={{
        position: 'absolute', top: 0, left: 48, right: 48, height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.5) 30%, rgba(201,168,76,0.5) 70%, transparent)',
      }} />

      {/* Glow orbs */}
      <div style={{
        position: 'absolute', bottom: -120, left: -80, width: 400, height: 400,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.07), transparent 65%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: -60, right: -60, width: 300, height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.06), transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Wolf Pack Banner */}
      <div style={{
        position: 'relative', zIndex: 1, marginBottom: 48,
        border: '1px solid rgba(201,168,76,0.15)', borderRadius: 16,
        padding: '28px 32px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: 24,
        background: 'rgba(201,168,76,0.02)',
        display: 'flex',
alignItems: 'center',
justifyContent: 'space-between',
gap: 24,
flexWrap: 'wrap',
rowGap: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 12,
            border: '1px solid rgba(201,168,76,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(201,168,76,0.06)', flexShrink: 0,
          }}>
            <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
              <path d="M20 4L8 12L4 22L10 28L10 36L20 30L30 36L30 28L36 22L32 12Z"
                stroke="#c9a84c" strokeWidth="1.5" strokeLinejoin="round" fill="rgba(201,168,76,0.08)" />
              <circle cx="14" cy="18" r="2" fill="#c9a84c" />
              <circle cx="26" cy="18" r="2" fill="#c9a84c" />
              <path d="M15 24Q20 28 25 24" stroke="#c9a84c" strokeWidth="1.2" strokeLinecap="round" fill="none" />
              <path d="M8 12L4 6L10 10" stroke="#c9a84c" strokeWidth="1.2" strokeLinejoin="round" fill="rgba(201,168,76,0.15)" />
              <path d="M32 12L36 6L30 10" stroke="#c9a84c" strokeWidth="1.2" strokeLinejoin="round" fill="rgba(201,168,76,0.15)" />
            </svg>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 900, letterSpacing: 1, marginBottom: 3 }}>
              <span style={{
                background: 'linear-gradient(135deg,#c9a84c,#e8c97e)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>WOLF PACK</span> ACCESS
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', letterSpacing: 1, fontWeight: 300 }}>
              Join 2M+ citizens already inside the metaverse
            </div>
          </div>
        </div>
        <button style={{
          flexShrink: 0, padding: '11px 28px', borderRadius: 999,
          background: 'linear-gradient(135deg,#c9a84c,#e8c97e)',
          color: '#000', fontSize: 11, fontWeight: 900, letterSpacing: 2,
          textTransform: 'uppercase', cursor: 'pointer', border: 'none', whiteSpace: 'nowrap',
        }}>
          Enter The Pack →
        </button>
      </div>

      {/* Main grid */}
    <div
  className="footer-grid"
  style={{
    position: 'relative',
    zIndex: 1,
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))',
    gap: 48,
    marginBottom: 56,
  }}
>
        {/* Brand col */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{
              width: 34, height: 34, borderRadius: '50%',
              background: 'linear-gradient(135deg,#c9a84c,#e8c97e)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <span style={{ fontSize: 11, fontWeight: 900, color: '#000', letterSpacing: 0.5 }}>CF</span>
            </div>
            <span style={{ fontSize: 13, fontWeight: 900, letterSpacing: 3, textTransform: 'uppercase' }}>
              <span style={{
                background: 'linear-gradient(135deg,#c9a84c,#e8c97e)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>CYBER</span>FICTION
            </span>
          </div>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', lineHeight: 1.8, maxWidth: 200, fontWeight: 300, marginBottom: 24 }}>
            Cyberfiction is the real story in the metaverse — a decentralized world built by its citizens.
          </p>
          {/* Socials */}
          <div style={{ display: 'flex', gap: 10 }}>
            {[
              { icon: '𝕏', label: 'Twitter' },
              { icon: 'DC', label: 'Discord' },
              { icon: 'IG', label: 'Instagram' },
              { icon: 'TG', label: 'Telegram' },
            ].map(s => (
              <a key={s.label} href="#" aria-label={s.label} style={{
                width: 34, height: 34, borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'rgba(255,255,255,0.4)', fontSize: 11, fontWeight: 700,
                textDecoration: 'none', letterSpacing: 0,
              }}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(links).map(([category, items]) => (
          <div key={category}>
            <h4 style={{
              fontSize: 10, letterSpacing: 3, textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.25)', marginBottom: 18, fontWeight: 700,
            }}>{category}</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 11, listStyle: 'none' }}>
              {items.map(item => (
                <li key={item}>
                  <a href="#" style={{
                    fontSize: 13, color: 'rgba(255,255,255,0.5)',
                    textDecoration: 'none', fontWeight: 300,
                    transition: 'color 0.2s',
                  }}
                    onMouseEnter={e => e.target.style.color = '#c9a84c'}
                    onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
     <div
  className="footer-bottom"
  style={{
    position: 'relative',
    zIndex: 1,
    paddingTop: 24,
    borderTop: '1px solid rgba(255,255,255,0.05)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    flexWrap: 'wrap',
  }}
>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.18)', fontWeight: 300 }}>
            © 2026{' '}
            <span style={{
              background: 'linear-gradient(135deg,#c9a84c,#e8c97e)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontWeight: 700,
            }}>Cyberfiction</span>.
            {' '}All rights reserved in the metaverse.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'rgba(255,255,255,0.2)' }}>
            <div style={{
              width: 6, height: 6, borderRadius: '50%', background: '#3ecf8e',
              animation: 'pulse-dot 2s ease-in-out infinite',
            }} />
            <span>All systems operational</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {['Privacy', 'Terms', 'Cookies'].map(l => (
            <a key={l} href="#" style={{
              fontSize: 11, color: 'rgba(255,255,255,0.18)',
              textDecoration: 'none', fontWeight: 300, transition: 'color 0.2s',
            }}
              onMouseEnter={e => e.target.style.color = 'rgba(201,168,76,0.8)'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.18)'}
            >
              {l}
            </a>
          ))}
        </div>
      </div>

     <style>{`
@keyframes pulse-dot{
  0%,100%{opacity:1}
  50%{opacity:.4}
}

@media (max-width: 992px){

  .footer-grid{
    grid-template-columns: repeat(2,1fr) !important;
    gap: 32px !important;
  }

}

@media (max-width: 768px){

  .footer-responsive{
    padding: 50px 20px 24px !important;
  }

  .footer-grid{
    grid-template-columns: 1fr !important;
    text-align:center;
    gap:28px !important;
  }

  .footer-bottom{
    flex-direction:column !important;
    justify-content:center !important;
    align-items:center !important;
    text-align:center;
    gap:20px !important;
  }

  .footer-bottom > div{
    justify-content:center !important;
  }
}

@media (max-width: 480px){

  .footer-responsive{
    padding:40px 15px 20px !important;
  }

  .footer-grid{
    gap:24px !important;
  }

  button{
    width:100%;
  }
}
`}</style>
    </footer>
  )
}
