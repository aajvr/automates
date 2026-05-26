function RegexIcon({ dark }) {
  return (
    <div
      className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-[0.75rem] font-black"
      style={{
        background: dark
          ? 'linear-gradient(135deg, rgba(79,110,247,0.2), rgba(139,92,246,0.15))'
          : 'linear-gradient(135deg, rgba(79,110,247,0.1), rgba(139,92,246,0.08))',
        border: dark ? '1px solid rgba(79,110,247,0.3)' : '1px solid rgba(79,110,247,0.22)',
        color: dark ? '#7fa0ff' : '#4f6ef7',
        fontFamily: 'monospace',
      }}
    >
      Σ*
    </div>
  )
}

export default function RegexStrip({ dfa, dark }) {
  return (
    <div
      className="flex-shrink-0 px-4 py-2.5 flex items-center gap-3"
      style={{
        background: dark ? 'rgba(5,9,30,0.7)' : '#ffffff',
        borderBottom: dark ? '1px solid rgba(79,110,247,0.12)' : '1px solid rgba(79,110,247,0.1)',
      }}
    >
      <RegexIcon dark={dark} />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className="text-[0.58rem] font-bold uppercase tracking-[.12em] flex-shrink-0"
            style={{ color: dark ? 'rgba(100,140,255,0.45)' : 'rgba(79,110,247,0.4)' }}
          >
            Regular Expression
          </span>
          <span className="text-[0.7rem] font-bold leading-tight" style={{ color: dark ? '#7fa0ff' : '#4f6ef7' }}>
            {dfa.regex}
          </span>
        </div>
        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
          <span className="text-[0.6rem]" style={{ color: dark ? 'rgba(100,140,255,0.45)' : 'rgba(79,110,247,0.4)' }}>≡</span>
          <span className="text-[0.65rem]" style={{ color: dark ? '#60a5fa' : '#2563eb' }}>{dfa.regexDesc}</span>
        </div>
      </div>

      {/* Chips */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        {dfa.stateCount && (
          <span
            className="text-[0.62rem] font-bold px-2.5 py-0.5 rounded-full"
            style={{
              background: dark ? 'rgba(79,110,247,0.12)' : 'rgba(79,110,247,0.08)',
              color: dark ? '#7fa0ff' : '#4f6ef7',
              border: dark ? '1px solid rgba(79,110,247,0.28)' : '1px solid rgba(79,110,247,0.2)',
            }}
          >
            {dfa.stateCount}
          </span>
        )}
        {dfa.shortestAccepted && (
          <span
            className="text-[0.62rem] font-bold px-2.5 py-0.5 rounded-full"
            style={{
              background: dark ? 'rgba(16,185,129,0.1)' : 'rgba(16,185,129,0.08)',
              color: dark ? '#34d399' : '#047857',
              border: dark ? '1px solid rgba(16,185,129,0.25)' : '1px solid rgba(16,185,129,0.2)',
            }}
          >
            min: {dfa.shortestAccepted}
          </span>
        )}
        {dfa.regexMeta && !dfa.stateCount && (
          <span
            className="text-[0.62rem] font-bold px-2.5 py-0.5 rounded-full"
            style={{
              background: dark ? 'rgba(16,185,129,0.1)' : 'rgba(5,150,105,0.07)',
              color: dark ? '#34d399' : '#059669',
              border: dark ? '1px solid rgba(16,185,129,0.25)' : '1px solid rgba(5,150,105,0.18)',
            }}
          >
            {dfa.regexMeta}
          </span>
        )}
      </div>
    </div>
  )
}
