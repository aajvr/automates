function StepsIcon({ dark }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 flex-shrink-0"
      style={{ color: dark ? 'rgba(100,140,255,0.55)' : 'rgba(79,110,247,0.5)' }}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  )
}

export default function TraceBar({ dfa, trace, dark }) {
  const { str, cur, done } = trace
  const accepted = dfa.ACC.has(cur)

  const borderColor = dark ? '1px solid rgba(79,110,247,0.1)' : '1px solid rgba(79,110,247,0.1)'

  return (
    <div
      className="flex-shrink-0 flex flex-col justify-center px-4 py-2 min-h-[56px]"
      style={{
        background: dark ? 'rgba(4,7,24,0.65)' : 'rgba(248,250,255,0.85)',
        borderBottom: borderColor,
      }}
    >
      {/* Top row: label + result */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <StepsIcon dark={dark} />
          <span
            className="text-[0.62rem] font-bold uppercase tracking-[.14em]"
            style={{ color: dark ? 'rgba(100,140,255,0.55)' : 'rgba(79,110,247,0.5)' }}
          >
            Trace
          </span>
          {!str && (
            <span className="text-[0.65rem] italic ml-1" style={{ color: dark ? 'rgba(80,120,255,0.3)' : 'rgba(79,110,247,0.32)' }}>
              — select a string to trace —
            </span>
          )}
        </div>

        {str && done && (
          <div className="flex items-center gap-2 text-[0.68rem] flex-shrink-0">
            <span className="font-mono font-bold" style={{ color: dark ? '#7fa0ff' : '#4f6ef7' }}>
              &quot;{str}&quot;
            </span>
            <span style={{ color: dark ? 'rgba(100,140,255,0.4)' : 'rgba(79,110,247,0.4)' }}>
              → q{cur}{accepted ? ' ★' : ''}
            </span>
            <span
              className="font-bold px-2.5 py-0.5 rounded-full text-[0.65rem]"
              style={accepted
                ? { background: 'rgba(16,185,129,0.12)', color: '#10b981', border: '1px solid rgba(16,185,129,0.3)' }
                : { background: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}
            >
              {accepted ? '✓ ACCEPTED' : '✗ REJECTED'}
            </span>
          </div>
        )}
      </div>

      {/* Bottom row: tape cells */}
      {str && (
        <div className="flex gap-1 mt-1.5 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {str.split('').map((ch, i) => (
            <div
              key={i}
              className="w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-md text-[0.82rem] font-bold"
              style={
                done && accepted
                  ? { background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.4)', color: '#10b981' }
                  : done
                  ? { background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.35)', color: '#ef4444' }
                  : {
                    background: dark ? 'rgba(8,16,52,0.6)' : '#ffffff',
                    border: dark ? '1px solid rgba(79,110,247,0.25)' : '1px solid rgba(79,110,247,0.2)',
                    color: dark ? '#a0b8ff' : '#4f6ef7',
                  }
              }
            >
              {ch}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
