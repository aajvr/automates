function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  )
}

function HexLogo() {
  return (
    <svg viewBox="0 0 32 32" className="w-8 h-8 flex-shrink-0">
      <defs>
        <linearGradient id="hexG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f6ef7" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <polygon points="16 2 29 9 29 23 16 30 3 23 3 9" fill="url(#hexG)" />
      <text x="16" y="21" textAnchor="middle" fill="white" fontSize="12" fontWeight="900" fontFamily="monospace">A</text>
    </svg>
  )
}

export default function Topbar({ activeTab, setActiveTab, dark, setDark }) {
  const tabs = ['REGEX 1', 'REGEX 2']
  const alphas = ['a, b', '0, 1']

  const headerStyle = dark
    ? {
      background: 'rgba(4, 8, 28, 0.9)',
      borderBottom: '1px solid rgba(79,110,247,0.15)',
      boxShadow: '0 1px 0 rgba(79,110,247,0.08), 0 4px 30px rgba(0,0,0,0.5)',
    }
    : {
      background: 'rgba(255,255,255,0.95)',
      borderBottom: '1px solid rgba(79,110,247,0.12)',
      boxShadow: '0 1px 0 rgba(79,110,247,0.06), 0 4px 20px rgba(79,110,247,0.06)',
    }

  return (
    <header
      className="flex-shrink-0 h-14 flex items-center justify-between px-5 relative z-20"
      style={headerStyle}
    >
      {/* Top glow line */}
      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(79,110,247,0.5), rgba(139,92,246,0.4), transparent)' }}
      />

      {/* Logo */}
      <div className="flex items-center gap-2.5 flex-shrink-0">
        <HexLogo />
        <div>
          <div
            className="text-2xl font-black tracking-[.1em] leading-none"
            style={{
              fontFamily: "'Bebas Neue', monospace",
              background: 'linear-gradient(90deg, #7fa0ff 0%, #c4b5fd 55%, #60a5fa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            AUTOMATES
          </div>
          <div
            className="text-[0.6rem] tracking-[.12em] uppercase mt-0.5"
            style={{ color: dark ? 'rgba(100,140,255,0.55)' : 'rgba(79,110,247,0.5)' }}
          >
            DFA Verifier · Batch Test · Step Trace
          </div>
        </div>
      </div>

      {/* Tab buttons */}
      <div className="flex gap-1.5 mx-4">
        {tabs.map((label, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className="relative px-5 py-1.5 rounded-full text-[0.78rem] font-bold tracking-wider transition-all duration-200"
            style={
              i === activeTab
                ? {
                  background: 'linear-gradient(135deg, #4f6ef7 0%, #7c3aed 100%)',
                  color: '#ffffff',
                  boxShadow: '0 4px 16px rgba(79,110,247,0.5), 0 0 0 1px rgba(127,160,255,0.3)',
                }
                : {
                  background: dark ? 'rgba(79,110,247,0.06)' : 'rgba(255,255,255,0.8)',
                  color: dark ? 'rgba(120,155,255,0.7)' : 'rgba(79,110,247,0.65)',
                  border: dark
                    ? '1px solid rgba(79,110,247,0.2)'
                    : '1px solid rgba(79,110,247,0.22)',
                }
            }
          >
            <span
              className="mr-1.5 inline-block w-1.5 h-1.5 rounded-full"
              style={{
                background: i === activeTab
                  ? 'rgba(255,255,255,0.7)'
                  : dark ? 'rgba(79,110,247,0.5)' : 'rgba(79,110,247,0.4)',
              }}
            />
            {label}
          </button>
        ))}
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <span
          className="hidden sm:block text-[0.65rem] uppercase tracking-widest"
          style={{ color: dark ? 'rgba(100,140,255,0.45)' : 'rgba(79,110,247,0.45)' }}
        >
          Language:
        </span>
        <div className="flex items-center gap-1">
          <span
            className="text-[0.78rem] font-bold px-4 py-1 rounded-full"
            style={{
              background: dark ? 'rgba(79,110,247,0.12)' : 'rgba(79,110,247,0.07)',
              color: dark ? '#7fa0ff' : '#4f6ef7',
              border: '1px solid rgba(79,110,247,0.28)',
              boxShadow: '0 0 14px rgba(79,110,247,0.12)',
            }}
          >
            {alphas[activeTab]}
          </span>
          <span className="text-[0.55rem]" style={{ color: dark ? 'rgba(100,140,255,0.45)' : 'rgba(79,110,247,0.4)' }}>∨</span>
        </div>

        <button
          onClick={() => setDark(d => !d)}
          title="Toggle theme"
          className="p-2 rounded-lg transition-all duration-200"
          style={{
            color: dark ? 'rgba(120,155,255,0.6)' : 'rgba(79,110,247,0.6)',
            border: '1px solid transparent',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(79,110,247,0.1)'
            e.currentTarget.style.borderColor = 'rgba(79,110,247,0.25)'
            e.currentTarget.style.color = dark ? '#7fa0ff' : '#4f6ef7'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.borderColor = 'transparent'
            e.currentTarget.style.color = dark ? 'rgba(120,155,255,0.6)' : 'rgba(79,110,247,0.6)'
          }}
        >
          {dark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  )
}
