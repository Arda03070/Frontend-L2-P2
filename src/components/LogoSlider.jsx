import { useLang } from '../i18n.jsx'

const logos = [
  { name: 'HTML', color: '#E34F26', glow: 'rgba(227, 79, 38, 0.45)' },
  { name: 'CSS', color: '#1572B6', glow: 'rgba(21, 114, 182, 0.45)' },
  { name: 'JS', color: '#F7DF1E', glow: 'rgba(247, 223, 30, 0.4)', dark: true },
  { name: 'PHP', color: '#777BB4', glow: 'rgba(119, 123, 180, 0.5)' },
  { name: 'Python', color: '#3776AB', glow: 'rgba(55, 118, 171, 0.5)' },
  { name: 'GitHub', color: '#f4f4f5', glow: 'rgba(255, 255, 255, 0.28)' },
  { name: 'LinkedIn', color: '#0A66C2', glow: 'rgba(10, 102, 194, 0.5)' },
  { name: 'WAMP', color: '#f26b21', glow: 'rgba(242, 107, 33, 0.45)' },
  { name: 'SQL', color: '#1d4ed8', glow: 'rgba(29, 78, 216, 0.45)' },
  { name: 'VS Code', color: '#007acc', glow: 'rgba(0, 122, 204, 0.5)' },
  { name: 'Azure', color: '#0089d6', glow: 'rgba(0, 137, 214, 0.5)' },
]

function Mark({ name }) {
  if (name === 'JS') {
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <rect width="80" height="80" rx="16" fill="#F7DF1E" />
        <text x="40" y="52" textAnchor="middle" fontSize="32" fontWeight="800" fill="#1a1a1a" fontFamily="Segoe UI, sans-serif">
          JS
        </text>
      </svg>
    )
  }

  if (name === 'PHP') {
    return (
      <svg viewBox="0 0 120 80" aria-hidden="true">
        <ellipse cx="60" cy="40" rx="54" ry="28" fill="#777BB4" />
        <text x="60" y="48" textAnchor="middle" fontSize="26" fontWeight="800" fill="#fff" fontFamily="Segoe UI, sans-serif">
          php
        </text>
      </svg>
    )
  }

  if (name === 'Python') {
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <rect width="80" height="80" rx="18" fill="#1b1f27" />
        <g transform="translate(11 11) scale(0.45)">
          <path
            fill="#3776AB"
            d="M63.4 4c-21.4.2-24.4 2.9-24.4 2.9l.1 9.7h24.8v2.9H28.2S12 17.6 12 40.2c0 22.6 14.5 21.8 14.5 21.8h8.7v-10.3s-.5-14.5 14.3-14.5h24.6s13.8.2 13.8-13.4V17.6S85.2 3.8 63.4 4zm-14 8.4a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6z"
          />
          <path
            fill="#FFD43B"
            d="M64.6 124c21.4-.2 24.4-2.9 24.4-2.9l-.1-9.7H64.1v-2.9h35.7S116 110.4 116 87.8c0-22.6-14.5-21.8-14.5-21.8h-8.7v10.3s.5 14.5-14.3 14.5H53.9s-13.8-.2-13.8 13.4v6.2s.3 13.8 24.5 13.6zm14-8.4a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6z"
          />
        </g>
      </svg>
    )
  }

  if (name === 'GitHub') {
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <rect width="80" height="80" rx="18" fill="#24292f" />
        <path
          fill="#fff"
          transform="translate(16 16) scale(2)"
          d="M12 .5C5.65.5.5 5.65.5 12.02c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.27-.01-1-.02-1.96-3.2.7-3.87-1.54-3.87-1.54-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.42.36.78 1.06.78 2.14 0 1.54-.02 2.78-.02 3.16 0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"
        />
      </svg>
    )
  }

  if (name === 'WAMP') {
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <rect width="80" height="80" rx="18" fill="#f26b21" />
        <text x="40" y="52" textAnchor="middle" fontSize="34" fontWeight="800" fill="#fff" fontFamily="Segoe UI, sans-serif">
          W
        </text>
      </svg>
    )
  }

  if (name === 'SQL') {
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <rect width="80" height="80" rx="18" fill="#1d4ed8" />
        <ellipse cx="40" cy="24" rx="18" ry="7" fill="#fff" />
        <path d="M22 24v26c0 4 8 7 18 7s18-3 18-7V24" fill="none" stroke="#fff" strokeWidth="4" />
        <path d="M22 35c0 4 8 7 18 7s18-3 18-7" fill="none" stroke="#fff" strokeWidth="3" />
      </svg>
    )
  }

  if (name === 'VS Code') {
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <rect width="80" height="80" rx="18" fill="#1e1e1e" />
        <path fill="#0065a9" d="M56 14 38 30 24 21 12 25v30l12 4 14-9 18 16 12-5V19L56 14z" />
        <path fill="#1f9cf0" d="M38 30 24 21v38l14-9z" />
        <path fill="#007acc" d="M56 52.5 38 40.5V30L56 18.5z" />
      </svg>
    )
  }

  if (name === 'Azure') {
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <rect width="80" height="80" rx="18" fill="#08324a" />
        <path fill="#0089d6" d="M22 62 36 16h8L34 62H22z" />
        <path fill="#5ec8f8" d="M40 16h10L62 62H50L40 16z" />
      </svg>
    )
  }

  if (name === 'LinkedIn') {
    return (
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <rect width="80" height="80" rx="18" fill="#0A66C2" />
        <path
          fill="#fff"
          transform="translate(18 16) scale(1.85)"
          d="M4.7 1.6A2.2 2.2 0 1 0 4.7 6a2.2 2.2 0 0 0 0-4.4zM2.7 8.2h4V22h-4V8.2zm6.3 0h3.8v1.9h.1c.5-1 1.8-2.1 3.8-2.1 4 0 4.8 2.7 4.8 6.1V22h-4v-6.1c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V22h-4V8.2z"
        />
      </svg>
    )
  }

  const color = name === 'HTML' ? '#E34F26' : '#1572B6'

  return (
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <path d="M40 4 72 16 66 50 40 76 14 50 8 16Z" fill={color} />
      <text x="40" y="46" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="Segoe UI, sans-serif">
        {name}
      </text>
    </svg>
  )
}

function LogoSlider() {
  const { t } = useLang()
  const loop = [...logos, ...logos]

  return (
    <section className="logo-slider" aria-label={t.logos}>
      <div className="logo-row">
        <div className="logo-slider-track">
          {loop.map((logo, index) => (
            <article
              className="logo-card"
              style={{ '--logo': logo.color, '--glow': logo.glow }}
              key={`${logo.name}-${index}`}
            >
              <span className="logo-shine" aria-hidden="true" />
              <span className="logo-mark">
                <Mark name={logo.name} />
              </span>
              <span className={`logo-name${logo.dark ? ' is-dark' : ''}`}>{logo.name}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LogoSlider
